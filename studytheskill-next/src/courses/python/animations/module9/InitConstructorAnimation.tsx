"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'The __init__ Constructor',
    code: [
        'class Dog:',
        '    def __init__(self, name, age):',
        '        self.name = name',
        '        self.age = age',
        '',
        'my_dog = Dog("Rex", 3)',
        'print(my_dog.name)',
        'print(my_dog.age)',
    ],
    steps: [
        {
            title: 'Class with __init__',
            description:
                'This Dog class has a special method called __init__. Python calls it automatically every time you create a new Dog object. It\'s the "setup routine" that initializes the object\'s data.',
            highlightLines: [0, 1, 2, 3],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Creating an Object: Dog("Rex", 3)',
            description:
                'When you write Dog("Rex", 3), Python first creates a new empty object. Then it automatically calls __init__(self, "Rex", 3) — passing the new object as "self" and your arguments as name and age.',
            highlightLines: [5],
            activeLine: 5,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Dog("Rex", 3) → triggers __init__' },
        },
        {
            title: '__init__ is Called Automatically',
            description:
                'Python creates a Stack Frame for __init__. The parameter "self" receives the new empty object. "name" receives "Rex" and "age" receives 3. You never call __init__ directly — Python does it for you.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'self', value: '<new Dog>', scope: 'local', category: 'parameter', highlight: true },
                { name: 'name', value: '"Rex"', scope: 'local', category: 'parameter', highlight: true },
                { name: 'age', value: '3', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'self = new empty object' },
        },
        {
            title: 'self.name = name',
            description:
                'This line attaches the value "Rex" to the object via self.name. "self" is the new object — so self.name creates an instance variable "name" on that specific object and sets it to "Rex".',
            highlightLines: [2],
            activeLine: 2,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog>', scope: 'local', category: 'parameter' },
                { name: 'name', value: '"Rex"', scope: 'local', category: 'parameter' },
                { name: 'age', value: '3', scope: 'local', category: 'parameter' },
                { name: 'self.name', value: '"Rex"', scope: 'local', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'self.age = age',
            description:
                'Similarly, self.age stores the value 3 on the object. After these two lines, the previously empty object now carries two pieces of data: name = "Rex" and age = 3.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog>', scope: 'local', category: 'parameter' },
                { name: 'name', value: '"Rex"', scope: 'local', category: 'parameter' },
                { name: 'age', value: '3', scope: 'local', category: 'parameter' },
                { name: 'self.name', value: '"Rex"', scope: 'local', category: 'variable' },
                { name: 'self.age', value: '3', scope: 'local', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: '__init__ Returns — Object is Ready',
            description:
                '__init__ finishes and its frame is destroyed. The fully initialized Dog object (with name="Rex", age=3) is returned and stored in my_dog.',
            highlightLines: [5],
            activeLine: 5,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'return', label: 'Initialized object → my_dog' },
        },
        {
            title: 'Accessing my_dog.name',
            description:
                'my_dog.name reads the "name" attribute that __init__ stored on the object. It returns "Rex".',
            highlightLines: [6],
            activeLine: 6,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog>', scope: 'global', category: 'variable' },
            ],
            output: ['Rex'],
        },
        {
            title: 'Accessing my_dog.age',
            description:
                'my_dog.age returns 3. The object permanently holds the data that __init__ attached to it via self.',
            highlightLines: [7],
            activeLine: 7,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog>', scope: 'global', category: 'variable' },
            ],
            output: ['Rex', '3'],
        },
        {
            title: 'Summary',
            description:
                '__init__ is the constructor — the automatic setup method. It receives the new object as "self" and your arguments as additional parameters. Use self.x = value to attach data to the object. The object keeps that data for its entire lifetime.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog>', scope: 'global', category: 'variable' },
            ],
            output: ['Rex', '3'],
        },
    ],
};

const InitConstructorAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default InitConstructorAnimation;
