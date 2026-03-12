"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'How Functions Work in Memory',
    code: [
        'def greet():',
        '    print("Hello!")',
        '',
        'greet()',
    ],
    steps: [
        {
            title: 'Welcome',
            description:
                'Let\'s trace exactly what happens in your computer\'s memory when you define and call a function. Click "Next →" to begin.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'idle' }],
            variables: [],
            output: [],
        },
        {
            title: 'Phase 1: Reading the Definition',
            description:
                'Python reads the "def" keyword and knows you\'re creating a blueprint. It does NOT run the code inside — it only takes note of it.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [],
            output: [],
            flowIndicator: { type: 'call', label: 'Reading definition…' },
        },
        {
            title: 'Function Object Created',
            description:
                'Python creates a Function Object in memory and stores a reference in the variable "greet" in the Global scope. Think of it as filing the blueprint in a cabinet.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Phase 2: The Function Call',
            description:
                'Python encounters greet(). The parentheses () are the Call Operator — they tell Python to find the function object and execute its blueprint.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [{ name: 'greet', value: '<function>', scope: 'global', category: 'variable' }],
            output: [],
            flowIndicator: { type: 'call', label: 'Calling greet()…' },
        },
        {
            title: 'Building a Stack Frame',
            description:
                'Python creates a temporary, isolated space called a "Stack Frame" for greet() to run in. This protects the rest of your program from side-effects.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet', name: 'greet()', status: 'creating' },
            ],
            variables: [{ name: 'greet', value: '<function>', scope: 'global', category: 'variable' }],
            output: [],
            flowIndicator: { type: 'call', label: 'Entering greet()' },
        },
        {
            title: 'Executing the Body',
            description:
                'The code inside the function runs entirely within its Stack Frame. print("Hello!") executes and produces output.',
            highlightLines: [0, 1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet', name: 'greet()', status: 'active' },
            ],
            variables: [{ name: 'greet', value: '<function>', scope: 'global', category: 'variable' }],
            output: ['Hello!'],
        },
        {
            title: 'Function Ends — Frame Destroyed',
            description:
                'The function finishes and its Stack Frame is immediately destroyed. Any local variables would be wiped clean. This is why local variables cannot be accessed outside a function.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'active' },
                { id: 'greet', name: 'greet()', status: 'returning' },
            ],
            variables: [{ name: 'greet', value: '<function>', scope: 'global', category: 'variable' }],
            output: ['Hello!'],
            flowIndicator: { type: 'return', label: 'Frame destroyed — returning to <module>' },
        },
        {
            title: 'Summary: Definition vs Execution',
            description:
                '"def" creates and saves the function object in memory. "()" builds a temporary Stack Frame to execute it, which is immediately destroyed afterwards. The function object remains available for future calls.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [{ name: 'greet', value: '<function>', scope: 'global', category: 'variable' }],
            output: ['Hello!'],
        },
    ],
};

const FunctionAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default FunctionAnimation;
