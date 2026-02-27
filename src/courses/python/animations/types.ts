import type React from 'react';

export type Module1AnimationType =
    | 'instruction-flow'
    | 'what-is-python'
    | 'language-comparison'
    | 'installation-process'
    | 'terminal-live'
    | 'file-to-terminal'
    | 'code-breakdown'
    | 'indentation-visualizer'
    | 'comment-ignore'
    | 'practice-mode';

export type Module2AnimationType =
    | 'memory-grid'
    | 'variable-box'
    | 'variable-assignment'
    | 'reassignment'
    | 'naming-rules';

export type Module3AnimationType =
    | 'int-data-type';

export type PythonAnimationType = Module1AnimationType | Module2AnimationType | Module3AnimationType | (string & {});

export interface AnimationRendererProps {
    animationType?: PythonAnimationType;
    className?: string;
}

export type AnimationComponent = React.ComponentType;
export type AnimationRegistry = Record<string, AnimationComponent>;
