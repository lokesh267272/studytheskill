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

export type PythonAnimationType = Module1AnimationType | (string & {});

export interface AnimationRendererProps {
    animationType?: PythonAnimationType;
    className?: string;
}

export type AnimationComponent = React.ComponentType;
export type AnimationRegistry = Record<string, AnimationComponent>;
