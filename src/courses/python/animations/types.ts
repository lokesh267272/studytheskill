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
    | 'bits-and-bytes'
    | 'variable-box'
    | 'variable-assignment'
    | 'reassignment'
    | 'naming-rules';

export type Module3AnimationType =
    | 'int-data-type'
    | 'float-data-type'
    | 'string-data-type'
    | 'bool-data-type'
    | 'type-transformation'
    | 'io-input-terminal';

export type Module4AnimationType =
    | 'arithmetic-operators'
    | 'assignment-operators'
    | 'comparison-operators'
    | 'logical-operators'
    | 'bitwise-operators'
    | 'bitwise-lab-interactive'
    | 'logical-lab-interactive';

export type Module5AnimationType =
    | 'if-else-statement'
    | 'elif-statement'
    | 'nested-if-else'
    | 'logic-flow-lab-interactive';

export type Module6AnimationType =
    | 'for-loop'
    | 'while-loop';

export type Module7AnimationType =
    | 'list-animation'
    | 'list-methods-animation'
    | 'tuple-animation'
    | 'tuple-methods-animation'
    | 'set-animation'
    | 'set-methods-animation'
    | 'dict-animation'
    | 'dict-methods-animation';

export type Module8AnimationType =
    | 'function-animation'
    | 'function-parameters-animation'
    | 'return-statement-animation'
    | 'keyword-arguments-animation'
    | 'scope-animation'
    | 'kwargs-animation';

export type Module9AnimationType =
    | 'class-blueprint-animation'
    | 'object-creation-animation'
    | 'init-constructor-animation'
    | 'instance-variables-animation'
    | 'methods-animation'
    | 'self-keyword-animation'
    | 'class-full-example-animation';

export type PythonAnimationType =
    | Module1AnimationType
    | Module2AnimationType
    | Module3AnimationType
    | Module4AnimationType
    | Module5AnimationType
    | Module6AnimationType
    | Module7AnimationType
    | Module8AnimationType
    | Module9AnimationType
    | (string & {});

export interface AnimationRendererProps {
    animationType?: PythonAnimationType;
    className?: string;
}

export type AnimationComponent = React.ComponentType;
export type AnimationRegistry = Record<string, AnimationComponent>;
