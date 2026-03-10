"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'The Return Statement',
    code: [
        'def add(a, b):',
        '    return a + b',
        '',
        'result = add(5, 3)',
        'print(result)',
    ],
    steps: [
        {
            title: 'Function Definition',
            description:
                'We define add() with two parameters: a and b. The function computes their sum and uses "return" to send the result back to the caller.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Calling add(5, 3)',
            description:
                'Python encounters result = add(5, 3). Before it can assign to "result", it must first execute add(5, 3) to get the return value.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Calling add(5, 3)…' },
        },
        {
            title: 'Arguments Mapped to Parameters',
            description:
                'A new Stack Frame is created for add(). The argument 5 maps to parameter "a" and 3 maps to parameter "b".',
            highlightLines: [0],
            activeLine: 0,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'add', name: 'add()', status: 'active' },
            ],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'a', value: '5', scope: 'local', category: 'parameter', highlight: true },
                { name: 'b', value: '3', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: '5 → a, 3 → b' },
        },
        {
            title: 'Computing the Return Value',
            description:
                'The return statement evaluates the expression a + b. With a = 5 and b = 3, the computed result is 8.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'add', name: 'add()', status: 'active' },
            ],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'a', value: '5', scope: 'local', category: 'parameter' },
                { name: 'b', value: '3', scope: 'local', category: 'parameter' },
                { name: 'return', value: '8', scope: 'local', category: 'return', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Returning the Value',
            description:
                'The "return" keyword sends the value 8 OUT of the function and back to the caller. The function stops executing and its Stack Frame begins to tear down.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'add', name: 'add()', status: 'returning' },
            ],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'a', value: '5', scope: 'local', category: 'parameter' },
                { name: 'b', value: '3', scope: 'local', category: 'parameter' },
                { name: 'return', value: '8', scope: 'local', category: 'return', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'return', label: 'Returning 8 → caller' },
        },
        {
            title: 'Storing the Result',
            description:
                'Back in the main script, the returned value 8 is caught and stored in the variable "result". The function\'s local scope is now completely gone.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'result', value: '8', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Printing the Result',
            description:
                'print(result) reads the value stored in "result" (which is 8) and outputs it to the terminal.',
            highlightLines: [4],
            activeLine: 4,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'result', value: '8', scope: 'global', category: 'variable' },
            ],
            output: ['8'],
        },
        {
            title: 'Summary',
            description:
                '"return" sends data from a function\'s local scope back to the caller. Without return, the function returns None. The returned value can be stored in a variable, printed, or used in any expression.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'add', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'result', value: '8', scope: 'global', category: 'variable' },
            ],
            output: ['8'],
        },
    ],
};

const ReturnStatementAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default ReturnStatementAnimation;
