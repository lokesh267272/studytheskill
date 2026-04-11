"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Parameters & Arguments',
    code: [
        'def greet(name):',
        '    print("Hi " + name)',
        '',
        'greet("Alice")',
        'greet("Bob")',
    ],
    steps: [
        {
            title: 'Defining the Function',
            description:
                'We define greet() with a parameter called "name". A parameter is an empty slot — a placeholder variable that waits for actual data.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'First Call: greet("Alice")',
            description:
                'We call greet() and pass the string "Alice" as an argument. An argument is the actual data that fills the parameter\'s slot.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Calling greet("Alice")' },
        },
        {
            title: 'Argument → Parameter Mapping',
            description:
                'A new Stack Frame is created. The argument "Alice" maps to the parameter "name". Inside the function, name = "Alice".',
            highlightLines: [0],
            activeLine: 0,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet-1', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: '"Alice" → name' },
        },
        {
            title: 'Executing the Body',
            description:
                'print("Hi " + name) executes. Since name = "Alice", it concatenates and prints "Hi Alice".',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet-1', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'parameter' },
            ],
            output: ['Hi Alice'],
        },
        {
            title: 'First Call Returns',
            description:
                'greet() finishes. Its Stack Frame (and the local variable "name") is destroyed. Control returns to the main script.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Hi Alice'],
            flowIndicator: { type: 'return', label: 'Returning to <module>' },
        },
        {
            title: 'Second Call: greet("Bob")',
            description:
                'We call greet() again with a different argument: "Bob". A brand new Stack Frame is created with name = "Bob".',
            highlightLines: [4],
            activeLine: 4,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet-2', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Bob"', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: ['Hi Alice'],
            flowIndicator: { type: 'call', label: '"Bob" → name' },
        },
        {
            title: 'Executing Again',
            description:
                'print("Hi " + name) runs again. This time name = "Bob", so it prints "Hi Bob". Same function, different data!',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet-2', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Bob"', scope: 'local', category: 'parameter' },
            ],
            output: ['Hi Alice', 'Hi Bob'],
        },
        {
            title: 'Dynamic Reusability',
            description:
                'Parameters make functions reusable. The same "greet" function produced different results by accepting different arguments. The blueprint never changes — only the data does.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Hi Alice', 'Hi Bob'],
        },
    ],
};

const FunctionParametersAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default FunctionParametersAnimation;
