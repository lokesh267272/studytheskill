"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Default & Keyword Arguments',
    code: [
        'def profile(name="N/A", age=0):',
        '    print(name, age)',
        '',
        'profile("Alice", 25)',
        'profile()',
        'profile(age=99, name="Bob")',
    ],
    steps: [
        {
            title: 'Definition with Defaults',
            description:
                'profile() has default values: name="N/A" and age=0. Using = in the parameter list provides a fallback that activates when no argument is given for that parameter.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Call 1: Positional Arguments',
            description:
                'profile("Alice", 25) passes arguments by position. "Alice" maps to the first parameter (name) and 25 maps to the second (age). Defaults are overridden.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p1', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'parameter', highlight: true },
                { name: 'age', value: '25', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Positional: "Alice" → name, 25 → age' },
        },
        {
            title: 'Output: Call 1',
            description:
                'print(name, age) outputs "Alice 25". The explicitly provided arguments overrode the default values.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p1', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Alice"', scope: 'local', category: 'parameter' },
                { name: 'age', value: '25', scope: 'local', category: 'parameter' },
            ],
            output: ['Alice 25'],
        },
        {
            title: 'Call 2: No Arguments — Defaults Activate!',
            description:
                'profile() is called with zero arguments. Since no data is provided, Python falls back to the default values: name="N/A" and age=0. The function doesn\'t crash!',
            highlightLines: [4],
            activeLine: 4,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p2', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"N/A"', scope: 'local', category: 'parameter', highlight: true },
                { name: 'age', value: '0', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: ['Alice 25'],
            flowIndicator: { type: 'call', label: 'No args → defaults activate!' },
        },
        {
            title: 'Output: Call 2',
            description:
                'print(name, age) outputs "N/A 0". The function safely used the fallback values we defined.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p2', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"N/A"', scope: 'local', category: 'parameter' },
                { name: 'age', value: '0', scope: 'local', category: 'parameter' },
            ],
            output: ['Alice 25', 'N/A 0'],
        },
        {
            title: 'Call 3: Keyword Arguments',
            description:
                'profile(age=99, name="Bob") uses keyword arguments. By explicitly naming each parameter, the order no longer matters — Python matches by name, not position.',
            highlightLines: [5],
            activeLine: 5,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p3', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Bob"', scope: 'local', category: 'parameter', highlight: true },
                { name: 'age', value: '99', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: ['Alice 25', 'N/A 0'],
            flowIndicator: { type: 'call', label: 'Keywords: age=99, name="Bob" (order ignored!)' },
        },
        {
            title: 'Output: Call 3',
            description:
                'print(name, age) outputs "Bob 99". Despite passing age first in the call, Python correctly matched each value to its named parameter.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'p3', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'name', value: '"Bob"', scope: 'local', category: 'parameter' },
                { name: 'age', value: '99', scope: 'local', category: 'parameter' },
            ],
            output: ['Alice 25', 'N/A 0', 'Bob 99'],
        },
        {
            title: 'Summary: Maximum Flexibility',
            description:
                'Default arguments provide safety fallbacks. Keyword arguments let you pass data in any order by naming the parameters. Together, they make Python functions incredibly flexible and readable.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ['Alice 25', 'N/A 0', 'Bob 99'],
        },
    ],
};

const KeywordArgumentsAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default KeywordArgumentsAnimation;
