import { motion } from 'framer-motion';
import type { AnimationRegistry, AnimationRendererProps } from './types';
import InstructionFlowAnimation from './module1/InstructionFlowAnimations';
import WhatIsPythonAnimation from './module1/whatispython';
import { LanguageComparisonAnimation } from './module1/LanguageComparisonAnimation';
import PythonInstallationProcessAnimation from './module1/pythoninstallationprocess';
import TerminalLiveAnimation from './module1/TerminalLiveAnimation';
import FileToTerminal from './module1/FileToTerminal';
import CodeBreakdownAnimation from './module1/CodeBreakdownAnimation';
import IndentationVisualizerAnimation from './module1/IndentationVisualizerAnimation';
import CommentIgnoreAnimation from './module1/CommentIgnoreAnimation';
import { PracticeModeAnimation } from './module1/PracticeModeAnimation';

const ANIMATION_REGISTRY: AnimationRegistry = {
    'instruction-flow': InstructionFlowAnimation,
    'what-is-python': WhatIsPythonAnimation,
    'language-comparison': LanguageComparisonAnimation,
    'installation-process': PythonInstallationProcessAnimation,
    'terminal-live': TerminalLiveAnimation,
    'file-to-terminal': FileToTerminal,
    'code-breakdown': CodeBreakdownAnimation,
    'indentation-visualizer': IndentationVisualizerAnimation,
    'comment-ignore': CommentIgnoreAnimation,
    'practice-mode': PracticeModeAnimation
};

const FallbackAnimation = ({ animationType }: { animationType?: string }) => (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
        <p className="text-sm font-semibold text-slate-700">Animation coming soon</p>
        <p className="mt-1 text-xs text-slate-500">
            {animationType ? `No renderer mapped for "${animationType}" yet.` : 'No animation type provided.'}
        </p>
    </div>
);

export const AnimationRenderer = ({ animationType, className = '' }: AnimationRendererProps) => {
    const AnimationComponent = animationType ? ANIMATION_REGISTRY[animationType] : undefined;

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
        >
            {AnimationComponent ? (
                <AnimationComponent />
            ) : (
                <FallbackAnimation animationType={animationType} />
            )}
        </motion.div>
    );
};
