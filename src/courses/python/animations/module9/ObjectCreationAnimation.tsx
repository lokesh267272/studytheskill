"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'What is an Object? — Instances from Blueprints',
    code: [
        'class Dog:',
        '    sound = "Woof"',
        '',
        'my_dog = Dog()',
        'your_dog = Dog()',
        '',
        'print(type(my_dog))',
        'print(my_dog is your_dog)',
    ],
    steps: [
        {
            title: 'The Class Blueprint Exists',
            description:
                'We already have the Dog class defined. It\'s a blueprint sitting in memory. Now let\'s create real objects from it.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Creating the First Object',
            description:
                'Dog() calls the class with parentheses — just like calling a function. Python creates a brand-new, empty object in memory and assigns it to my_dog. This object is an "instance" of Dog.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog object>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Dog() → new Dog instance' },
        },
        {
            title: 'Creating the Second Object',
            description:
                'Dog() is called again, creating a completely separate object stored in your_dog. Each call to Dog() produces a new, independent instance with its own identity in memory.',
            highlightLines: [4],
            activeLine: 4,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
                { name: 'your_dog', value: '<Dog object>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Dog() → another new instance' },
        },
        {
            title: 'Checking the Object\'s Type',
            description:
                'type(my_dog) confirms that my_dog is an instance of the Dog class. The object "remembers" which blueprint it was created from.',
            highlightLines: [6],
            activeLine: 6,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
                { name: 'your_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>"],
        },
        {
            title: 'Are They the Same Object?',
            description:
                'my_dog is your_dog returns False. Although both were created from the same class, they are two separate objects occupying different locations in memory. Same blueprint, different instances.',
            highlightLines: [7],
            activeLine: 7,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
                { name: 'your_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>", 'False'],
        },
        {
            title: 'Summary: Objects are Instances',
            description:
                'An object is a concrete instance built from a class blueprint. Call the class like a function — ClassName() — to create one. Each object is independent: same structure, separate data.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
                { name: 'your_dog', value: '<Dog object>', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>", 'False'],
        },
    ],
};

const ObjectCreationAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default ObjectCreationAnimation;
