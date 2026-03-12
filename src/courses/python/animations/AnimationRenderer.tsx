"use client";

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
import MemoryGridAnimation from './module2/MemoryGridAnimation';
import VariableBoxAnimation from './module2/VariableBoxAnimation';
import VariableAssignmentAnimation from './module2/VariableAssignmentAnimation';
import ReassignmentAnimation from './module2/ReassignmentAnimation';
import NamingRulesAnimation from './module2/NamingRulesAnimation';
import BitsAndBytesAnimation from './module2/BitsAndBytesAnimation';
import IntDataTypeAnimation from './module3/IntDataTypeAnimation';
import FloatDataTypeAnimation from './module3/FloatDataTypeAnimation';
import StringDataTypeAnimation from './module3/StringDataTypeAnimation';
import BoolDataTypeAnimation from './module3/BoolDataTypeAnimation';
import TypeTransformationAnimation from './module3/TypeTransformationAnimation';
import InputTerminalAnimation from './module3/InputTerminalAnimation';
import ArithmeticOperatorsAnimation from './module4/ArithmeticOperatorsAnimation';
import AssignmentOperatorsAnimation from './module4/AssignmentOperatorsAnimation';
import ComparisonOperatorsAnimation from './module4/ComparisonOperatorsAnimation';
import LogicalOperatorsAnimation from './module4/LogicalOperatorsAnimation';
import BitwiseOperatorsAnimation from './module4/BitwiseOperatorsAnimation';
import BitwiseLabInteractive from './module4/BitwiseLabInteractive';
import LogicalOperatorsLabInteractive from './module4/LogicalOperatorsLabInteractive';
import IfElseAnimation from './module5/IfElseAnimation';
import ElifAnimation from './module5/ElifAnimation';
import NestedIfElseAnimation from './module5/NestedIfElse';
import LogicFlowLabInteractive from './module5/LogicFlowLabInteractive';
import ForLoopAnimation from './module6/ForLoopAnimation';
import WhileLoopAnimation from './module6/WhileLoopAnimation';
import ListAnimation from './module7/ListAnimation';
import TupleAnimation from './module7/TupleAnimation';
import SetAnimation from './module7/SetAnimation';
import DictionaryAnimation from './module7/DictionaryAnimation';
import ListMethodsAnimation from './module7/ListMethodsAnimation';
import TupleMethodsAnimation from './module7/TupleMethodsAnimation';
import SetMethodsAnimation from './module7/SetMethodsAnimation';
import DictionaryMethodsAnimation from './module7/DictionaryMethodsAnimation';
import FunctionAnimation from './module8/FunctionAnimation';
import FunctionParametersAnimation from './module8/FunctionParametersAnimation';
import ReturnStatementAnimation from './module8/ReturnStatementAnimation';
import KeywordArgumentsAnimation from './module8/KeywordArgumentsAnimation';
import ScopeAnimation from './module8/ScopeAnimation';
import KwargsAnimation from './module8/kwargsAnimation';
import ClassBlueprintAnimation from './module9/ClassBlueprintAnimation';
import ObjectCreationAnimation from './module9/ObjectCreationAnimation';
import InitConstructorAnimation from './module9/InitConstructorAnimation';
import InstanceVariablesAnimation from './module9/InstanceVariablesAnimation';
import MethodsAnimation from './module9/MethodsAnimation';
import SelfKeywordAnimation from './module9/SelfKeywordAnimation';
import ClassFullExampleAnimation from './module9/ClassFullExampleAnimation';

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
    'practice-mode': PracticeModeAnimation,
    'memory-grid': MemoryGridAnimation,
    'bits-and-bytes': BitsAndBytesAnimation,
    'variable-box': VariableBoxAnimation,
    'variable-assignment': VariableAssignmentAnimation,
    'reassignment': ReassignmentAnimation,
    'naming-rules': NamingRulesAnimation,
    'int-data-type': IntDataTypeAnimation,
    'float-data-type': FloatDataTypeAnimation,
    'string-data-type': StringDataTypeAnimation,
    'bool-data-type': BoolDataTypeAnimation,
    'type-transformation': TypeTransformationAnimation,
    'io-input-terminal': InputTerminalAnimation,
    'arithmetic-operators': ArithmeticOperatorsAnimation,
    'assignment-operators': AssignmentOperatorsAnimation,
    'comparison-operators': ComparisonOperatorsAnimation,
    'logical-operators': LogicalOperatorsAnimation,
    'bitwise-operators': BitwiseOperatorsAnimation,
    'bitwise-lab-interactive': BitwiseLabInteractive,
    'logical-lab-interactive': LogicalOperatorsLabInteractive,
    'if-else-statement': IfElseAnimation,
    'elif-statement': ElifAnimation,
    'nested-if-else': NestedIfElseAnimation,
    'logic-flow-lab-interactive': LogicFlowLabInteractive,
    'for-loop': ForLoopAnimation,
    'while-loop': WhileLoopAnimation,
    'list-animation': ListAnimation,
    'list-methods-animation': ListMethodsAnimation,
    'tuple-animation': TupleAnimation,
    'tuple-methods-animation': TupleMethodsAnimation,
    'set-animation': SetAnimation,
    'set-methods-animation': SetMethodsAnimation,
    'dict-animation': DictionaryAnimation,
    'dict-methods-animation': DictionaryMethodsAnimation,
    'function-animation': FunctionAnimation,
    'function-parameters-animation': FunctionParametersAnimation,
    'return-statement-animation': ReturnStatementAnimation,
    'keyword-arguments-animation': KeywordArgumentsAnimation,
    'scope-animation': ScopeAnimation,
    'kwargs-animation': KwargsAnimation,
    'class-blueprint-animation': ClassBlueprintAnimation,
    'object-creation-animation': ObjectCreationAnimation,
    'init-constructor-animation': InitConstructorAnimation,
    'instance-variables-animation': InstanceVariablesAnimation,
    'methods-animation': MethodsAnimation,
    'self-keyword-animation': SelfKeywordAnimation,
    'class-full-example-animation': ClassFullExampleAnimation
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
