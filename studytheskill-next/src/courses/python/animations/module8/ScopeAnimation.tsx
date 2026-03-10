"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Local vs Global Scope',
    code: [
        'msg = "Hello"',
        '',
        'def greet():',
        '    name = "Alice"',
        '    print(msg, name)',
        '',
        'greet()',
        'print(name)  # Error!',
    ],
    steps: [
        {
            title: 'Creating a Global Variable',
            description:
                'msg = "Hello" is created outside any function, making it a Global variable. It lives in the Global Scope and is accessible from anywhere in the program.',
            highlightLines: [0],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Defining the Function',
            description:
                'We define greet(). Remember, the code inside does NOT execute yet — Python just saves the function blueprint in memory.',
            highlightLines: [2, 3, 4],
            activeLine: 2,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Calling greet()',
            description:
                'Python creates a new Stack Frame — a temporary, isolated "room" for the function to run in. Think of it as a "One-Way Glass Room".',
            highlightLines: [6],
            activeLine: 6,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet', name: 'greet()', status: 'creating' },
            ],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Entering greet() — new local scope' },
        },
        {
            title: 'Creating a Local Variable',
            description:
                'name = "Alice" is created INSIDE the function. This makes it a Local variable — it only exists within greet()\'s Stack Frame and will be destroyed when the function ends.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Looking Outward (One-Way Glass)',
            description:
                'print(msg, name) works! Code inside a function CAN see out to read global variables (msg). It can also see its own local variables (name). This produces "Hello Alice".',
            highlightLines: [4],
            activeLine: 4,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'greet', name: 'greet()', status: 'active' },
            ],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'variable' },
            ],
            output: ['Hello Alice'],
            flowIndicator: { type: 'call', label: 'Local reads Global msg ✓' },
        },
        {
            title: 'Function Ends — Local Scope Destroyed',
            description:
                'greet() finishes. Its Stack Frame is destroyed, and with it, the local variable "name" is wiped from memory forever. It no longer exists anywhere.',
            highlightLines: [6],
            activeLine: 6,
            callStack: [
                { id: 'global', name: '<module>', status: 'active' },
                { id: 'greet', name: 'greet()', status: 'returning' },
            ],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Hello Alice'],
            flowIndicator: { type: 'return', label: 'Local scope destroyed — "name" is gone' },
        },
        {
            title: 'Accessing Local Variable Outside — ERROR!',
            description:
                'print(name) tries to access "name" from the global scope, but "name" was a local variable that no longer exists. Python raises a NameError! The global script CANNOT see inside a function\'s local scope.',
            highlightLines: [7],
            activeLine: 7,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Hello Alice', "NameError: name 'name' is not defined"],
            isErrorOutput: [false, true],
            flowIndicator: { type: 'error', label: 'NameError — "name" not found in global scope' },
        },
        {
            title: 'The Vegas Rule',
            description:
                'What happens in a function, stays in a function. Local variables are born when the function starts and die when it ends. Code inside can look OUT to global scope, but the global scope can NEVER look IN.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'msg', value: '"Hello"', scope: 'global', category: 'variable' },
                { name: 'greet', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Hello Alice', "NameError: name 'name' is not defined"],
            isErrorOutput: [false, true],
        },
    ],
};

const ScopeAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default ScopeAnimation;
