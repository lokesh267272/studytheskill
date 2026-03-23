"use client";

import React from 'react';
import FunctionStepVisualizer from './shared/FunctionStepVisualizer';
import type { VisualizerConfig } from './shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: '*args and **kwargs',
    code: [
        'def smoothie(*args):',
        '    print("Fruits:", args)',
        '',
        'smoothie("Apple", "Banana", "Kiwi")',
        '',
        'def profile(**kwargs):',
        '    print("Data:", kwargs)',
        '',
        'profile(name="Alice", age=25)',
    ],
    steps: [
        {
            title: 'The Problem: Fixed Parameters',
            description:
                'Normally, a function expects an exact number of arguments. But what if we want to accept ANY number of inputs without rewriting the function? That\'s where *args and **kwargs come in.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'idle' }],
            variables: [],
            output: [],
        },
        {
            title: 'Defining *args',
            description:
                'Adding a single asterisk * before a parameter name lets it catch ANY number of extra positional arguments. Python automatically packs them into a tuple.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Calling with Multiple Positional Args',
            description:
                'smoothie("Apple", "Banana", "Kiwi") passes 3 arguments. The *args parameter catches all of them and packs them into a single tuple.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'smoothie', name: 'smoothie()', status: 'active' },
            ],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                {
                    name: 'args',
                    value: '("Apple", "Banana", "Kiwi")',
                    scope: 'local',
                    category: 'parameter',
                    highlight: true,
                },
            ],
            output: [],
            flowIndicator: { type: 'call', label: '3 values → packed into tuple' },
        },
        {
            title: '*args Output',
            description:
                'print("Fruits:", args) displays the tuple. Note: "args" is just a naming convention — you could call it *fruits or *items!',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'smoothie', name: 'smoothie()', status: 'active' },
            ],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                {
                    name: 'args',
                    value: '("Apple", "Banana", "Kiwi")',
                    scope: 'local',
                    category: 'parameter',
                },
            ],
            output: ["Fruits: ('Apple', 'Banana', 'Kiwi')"],
        },
        {
            title: 'Defining **kwargs',
            description:
                'Adding two asterisks ** before a parameter name catches ANY number of keyword arguments (name=value pairs). Python packs them into a dictionary.',
            highlightLines: [5, 6],
            activeLine: 5,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: ["Fruits: ('Apple', 'Banana', 'Kiwi')"],
        },
        {
            title: 'Calling with Keyword Args',
            description:
                'profile(name="Alice", age=25) passes named arguments. **kwargs catches them and packs them into a dictionary: {\'name\': \'Alice\', \'age\': 25}.',
            highlightLines: [8],
            activeLine: 8,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'profile', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                {
                    name: 'kwargs',
                    value: "{'name': 'Alice', 'age': 25}",
                    scope: 'local',
                    category: 'parameter',
                    highlight: true,
                },
            ],
            output: ["Fruits: ('Apple', 'Banana', 'Kiwi')"],
            flowIndicator: { type: 'call', label: 'Key-value pairs → packed into dict' },
        },
        {
            title: '**kwargs Output',
            description:
                'print("Data:", kwargs) displays the dictionary. "kwargs" is also just a convention — you could name it **details or **info!',
            highlightLines: [6],
            activeLine: 6,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'profile', name: 'profile()', status: 'active' },
            ],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
                {
                    name: 'kwargs',
                    value: "{'name': 'Alice', 'age': 25}",
                    scope: 'local',
                    category: 'parameter',
                },
            ],
            output: ["Fruits: ('Apple', 'Banana', 'Kiwi')", "Data: {'name': 'Alice', 'age': 25}"],
        },
        {
            title: 'The Golden Rule of Order',
            description:
                'When combining all types, they MUST appear in this exact order: 1) Standard parameters → 2) *args (extra positional) → 3) **kwargs (extra keyword). Example: def func(a, b, *args, **kwargs)',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'smoothie', value: '<function>', scope: 'global', category: 'variable' },
                { name: 'profile', value: '<function>', scope: 'global', category: 'variable' },
            ],
            output: ["Fruits: ('Apple', 'Banana', 'Kiwi')", "Data: {'name': 'Alice', 'age': 25}"],
        },
    ],
};

const KwargsAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default KwargsAnimation;
