"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'The "self" Keyword — How Objects Stay Separate',
    code: [
        'class Counter:',
        '    def __init__(self):',
        '        self.count = 0',
        '',
        '    def increment(self):',
        '        self.count += 1',
        '        return self.count',
        '',
        'c1 = Counter()',
        'c2 = Counter()',
        'print(c1.increment())',
        'print(c1.increment())',
        'print(c2.increment())',
    ],
    steps: [
        {
            title: 'The Counter Class',
            description:
                'Counter has __init__ (sets count to 0) and increment (adds 1 and returns the new count). The key is "self" — it\'s how each method knows WHICH object to operate on.',
            highlightLines: [0, 1, 2, 4, 5, 6],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Creating c1 and c2',
            description:
                'Two independent Counter objects are created. Each has its own "count" attribute starting at 0. They are completely separate in memory.',
            highlightLines: [8, 9],
            activeLine: 9,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'c1', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c1.count', value: '0', scope: 'global', category: 'variable' },
                { name: 'c2', value: '<Counter>', scope: 'global', category: 'variable', highlight: true },
                { name: 'c2.count', value: '0', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'c1.increment() — self = c1',
            description:
                'When you call c1.increment(), Python passes c1 as "self". Inside the method, self.count refers to c1\'s count — not c2\'s. self.count goes from 0 to 1.',
            highlightLines: [10],
            activeLine: 10,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'inc-1', name: 'increment()', status: 'active' },
            ],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'c1', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c1.count', value: '1', scope: 'global', category: 'variable', highlight: true },
                { name: 'c2', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c2.count', value: '0', scope: 'global', category: 'variable' },
                { name: 'self', value: 'c1', scope: 'local', category: 'parameter' },
                { name: 'return', value: '1', scope: 'local', category: 'return', highlight: true },
            ],
            output: ['1'],
            flowIndicator: { type: 'call', label: 'self = c1 → c1.count becomes 1' },
        },
        {
            title: 'c1.increment() again — self = c1',
            description:
                'c1.increment() is called again. self is still c1. self.count (which is now 1) becomes 2. Notice c2.count is still 0 — untouched!',
            highlightLines: [11],
            activeLine: 11,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'inc-2', name: 'increment()', status: 'active' },
            ],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'c1', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c1.count', value: '2', scope: 'global', category: 'variable', highlight: true },
                { name: 'c2', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c2.count', value: '0', scope: 'global', category: 'variable' },
                { name: 'self', value: 'c1', scope: 'local', category: 'parameter' },
                { name: 'return', value: '2', scope: 'local', category: 'return', highlight: true },
            ],
            output: ['1', '2'],
            flowIndicator: { type: 'call', label: 'self = c1 → c1.count becomes 2' },
        },
        {
            title: 'c2.increment() — self = c2 this time!',
            description:
                'Now c2.increment() is called. This time self = c2, so self.count refers to c2\'s count (which is still 0). It becomes 1. c1.count remains 2. This is the magic of "self" — it routes each call to the correct object.',
            highlightLines: [12],
            activeLine: 12,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'inc-3', name: 'increment()', status: 'active' },
            ],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'c1', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c1.count', value: '2', scope: 'global', category: 'variable' },
                { name: 'c2', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c2.count', value: '1', scope: 'global', category: 'variable', highlight: true },
                { name: 'self', value: 'c2', scope: 'local', category: 'parameter', highlight: true },
                { name: 'return', value: '1', scope: 'local', category: 'return', highlight: true },
            ],
            output: ['1', '2', '1'],
            flowIndicator: { type: 'call', label: 'self = c2 → c2.count becomes 1' },
        },
        {
            title: 'Summary: self Routes to the Right Object',
            description:
                '"self" is a reference to the specific object that called the method. obj.method() becomes Class.method(obj). This is how Python keeps each object\'s data separate — the same code operates on different data depending on which object calls it.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Counter', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'c1', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c1.count', value: '2', scope: 'global', category: 'variable' },
                { name: 'c2', value: '<Counter>', scope: 'global', category: 'variable' },
                { name: 'c2.count', value: '1', scope: 'global', category: 'variable' },
            ],
            output: ['1', '2', '1'],
        },
    ],
};

const SelfKeywordAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default SelfKeywordAnimation;
