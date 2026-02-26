import React, { useState, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { getPyodide } from './pyodideLoader';

export interface PyodideMonacoEditorProps {
  starterCode: string;
  expectedOutput?: string;
}

export function PyodideMonacoEditor({ starterCode, expectedOutput }: PyodideMonacoEditorProps) {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Preload Pyodide on mount so it's ready when user clicks Run
  React.useEffect(() => {
    let cancelled = false;
    getPyodide()
      .then(() => {
        if (!cancelled) setPyodideReady(true);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Failed to load Python runtime');
      });
    return () => { cancelled = true; };
  }, []);

  const handleRun = useCallback(async () => {
    setOutput('');
    setIsRunning(true);
    try {
      const pyodide = await getPyodide();
      const lines: string[] = [];
      const flush = (text: string) => { lines.push(text); };

      if (pyodide.setStdout) {
        pyodide.setStdout({ batched: flush });
      }
      if (pyodide.setStderr) {
        pyodide.setStderr({ batched: flush });
      }

      await pyodide.runPythonAsync(code);
      setOutput(lines.length > 0 ? lines.join('') : '(no output)');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setOutput(`Error: ${message}`);
    } finally {
      setIsRunning(false);
    }
  }, [code]);

  if (loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        <p className="font-semibold">Could not load Python runtime</p>
        <p className="mt-1">{loadError}</p>
        <p className="mt-2 text-xs">Check your connection and try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-slate-200 bg-slate-900 overflow-hidden min-h-[200px]">
        <Editor
          height="240px"
          defaultLanguage="python"
          value={code}
          onChange={(value) => setCode(value ?? '')}
          theme="vs-dark"
          loading={
            <div className="flex items-center justify-center h-[240px] bg-slate-900 text-slate-400 text-sm">
              Loading editor...
            </div>
          }
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            scrollbar: {
              alwaysConsumeMouseWheel: false,
            },
            padding: { top: 12 },
          }}
        />
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="button"
          onClick={handleRun}
          disabled={isRunning || !pyodideReady}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isRunning ? 'Running...' : pyodideReady ? 'Run' : 'Loading Python...'}
        </button>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Output</p>
        <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 min-h-[80px] whitespace-pre-wrap font-mono">
          {output || '(Run the code to see output)'}
        </pre>
      </div>

      {expectedOutput !== undefined && expectedOutput !== '' && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Expected Output</p>
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 whitespace-pre-wrap font-mono">
            {expectedOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
