"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'What is a Class? — The Blueprint',
    code: [
        'class Dog:',
        '    sound = "Woof"',
        '',
        'print(Dog)',
        'print(type(Dog))',
    ],
    steps: [
        {
            title: 'Welcome',
            description:
                'A class is a blueprint — a template that describes what data and behavior an object will have. Let\'s see how Python handles the "class" keyword step by step.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'idle' }],
            variables: [],
            output: [],
        },
        {
            title: 'Defining the Class',
            description:
                'Python reads the "class" keyword and creates a new Class Object in memory. The name "Dog" is saved in the global namespace, pointing to this class object — just like how "def" saves a function.',
            highlightLines: [0, 1],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Reading class definition…' },
        },
        {
            title: 'Class Attribute: sound',
            description:
                'Inside the class body, sound = "Woof" creates a class attribute. This belongs to the class itself (the blueprint) and will be shared by all objects created from Dog — unless overridden.',
            highlightLines: [1],
            activeLine: 1,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'Dog.sound', value: '"Woof"', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Printing the Class Object',
            description:
                'print(Dog) outputs the class object itself. Python shows <class \'__main__.Dog\'> — confirming Dog is a class defined in the main script. The class is a first-class object in Python, like a function.',
            highlightLines: [3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'Dog.sound', value: '"Woof"', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>"],
        },
        {
            title: 'Checking the Type of a Class',
            description:
                'type(Dog) returns <class \'type\'>. In Python, a class is itself an object whose type is "type". This is a deep concept — for now, the key takeaway is that a class is a real object stored in memory, not just syntax.',
            highlightLines: [4],
            activeLine: 4,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'Dog.sound', value: '"Woof"', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>", "<class 'type'>"],
        },
        {
            title: 'Summary: Class = Blueprint',
            description:
                'A class is a blueprint stored in memory. It defines attributes and methods that future objects will have. By itself, a class doesn\'t do much — its real power comes when you create objects (instances) from it.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'Dog.sound', value: '"Woof"', scope: 'global', category: 'variable' },
            ],
            output: ["<class '__main__.Dog'>", "<class 'type'>"],
        },
    ],
};

const ClassBlueprintAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default ClassBlueprintAnimation;
