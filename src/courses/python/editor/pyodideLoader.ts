/**
 * Cached Pyodide loader. Loads Pyodide from CDN on first use; reuses the same instance.
 * Only used inside the Python course editor (lazy-loaded).
 */

const PYODIDE_VERSION = '0.26.2';
const CDN_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full`;

interface PythonNamespace {
  destroy(): void;
}

export interface PyodideInterface {
  runPythonAsync(code: string, options: { globals: PythonNamespace }): Promise<unknown>;
  runPython(code: string): unknown;
  setStdout?(opts: { batched?: (output: string) => void }): void;
  setStderr?(opts: { batched?: (output: string) => void }): void;
}

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

let pyodidePromise: Promise<PyodideInterface> | null = null;

function loadPyodideScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Pyodide requires browser'));
  if (window.loadPyodide) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${CDN_BASE}/pyodide.js`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Pyodide script'));
    document.head.appendChild(script);
  });
}

export function getPyodide(): Promise<PyodideInterface> {
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = loadPyodideScript().then(() => {
    const loadPyodide = window.loadPyodide;
    if (!loadPyodide) return Promise.reject(new Error('loadPyodide not found'));
    return loadPyodide({ indexURL: CDN_BASE });
  });

  return pyodidePromise;
}

// Pyodide shares output streams between editors, so serialize runs as well as
// giving each independent exercise its own Python globals.
let runQueue: Promise<void> = Promise.resolve();

export function runExample(code: string): Promise<string> {
  const run = runQueue.then(async () => {
    const python = await getPyodide();
    const globals = python.runPython("dict(__name__='__main__')") as PythonNamespace;
    const lines: string[] = [];
    const capture = (line: string) => { lines.push(line); };
    try {
      python.setStdout?.({ batched: capture });
      python.setStderr?.({ batched: capture });
      await python.runPythonAsync(code, { globals });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      lines.push(message.trim().split('\n').pop() || 'Python execution failed');
    } finally {
      globals.destroy();
    }
    return lines.length ? lines.join('\n') : '(no output)';
  });
  runQueue = run.then(() => undefined, () => undefined);
  return run;
}
