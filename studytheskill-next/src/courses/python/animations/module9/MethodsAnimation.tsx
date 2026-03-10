"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Methods — Giving Objects Behavior',
    code: [
        'class Dog:',
        '    def __init__(self, name):',
        '        self.name = name',
        '',
        '    def bark(self):',
        '        print(self.name + " says Woof!")',
        '',
        '    def rename(self, new_name):',
        '        self.name = new_name',
        '',
        'my_dog = Dog("Rex")',
        'my_dog.bark()',
        'my_dog.rename("Max")',
        'my_dog.bark()',
    ],
    steps: [
        {
            title: 'Class with Methods',
            description:
                'This Dog class has __init__ (the constructor), bark (prints a greeting), and rename (changes the name). Methods are functions that live inside a class and operate on objects via "self".',
            highlightLines: [0, 1, 2, 4, 5, 7, 8],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Creating my_dog',
            description:
                'Dog("Rex") creates a new object and __init__ sets self.name = "Rex". The fully initialized object is stored in my_dog.',
            highlightLines: [10],
            activeLine: 10,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Rex">', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'return', label: '__init__ → my_dog (name="Rex")' },
        },
        {
            title: 'Calling my_dog.bark()',
            description:
                'When you call my_dog.bark(), Python translates it to Dog.bark(my_dog). The object my_dog is automatically passed as the "self" parameter. A new stack frame is created for bark().',
            highlightLines: [11],
            activeLine: 11,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'bark-1', name: 'bark()', status: 'creating' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog "Rex">', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'my_dog.bark() → self = my_dog' },
        },
        {
            title: 'Inside bark(): self.name + " says Woof!"',
            description:
                'self.name accesses the calling object\'s "name" attribute, which is "Rex". The method prints "Rex says Woof!" and returns.',
            highlightLines: [5],
            activeLine: 5,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'bark-1', name: 'bark()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog "Rex">', scope: 'local', category: 'parameter' },
                { name: 'self.name', value: '"Rex"', scope: 'local', category: 'variable' },
            ],
            output: ['Rex says Woof!'],
        },
        {
            title: 'Calling my_dog.rename("Max")',
            description:
                'rename() receives self = my_dog and new_name = "Max". A method can take additional arguments beyond self, just like any function.',
            highlightLines: [12],
            activeLine: 12,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'rename', name: 'rename()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog "Rex">', scope: 'local', category: 'parameter' },
                { name: 'new_name', value: '"Max"', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: ['Rex says Woof!'],
            flowIndicator: { type: 'call', label: 'my_dog.rename("Max")' },
        },
        {
            title: 'Inside rename(): self.name = new_name',
            description:
                'self.name is updated to "Max". Since self IS my_dog, this permanently changes my_dog\'s name attribute. Methods can modify the object\'s state!',
            highlightLines: [8],
            activeLine: 8,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'rename', name: 'rename()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Max">', scope: 'global', category: 'variable', highlight: true },
                { name: 'self', value: '<Dog "Max">', scope: 'local', category: 'parameter' },
                { name: 'self.name', value: '"Max"', scope: 'local', category: 'variable', highlight: true },
            ],
            output: ['Rex says Woof!'],
        },
        {
            title: 'Calling my_dog.bark() Again',
            description:
                'bark() is called again. self.name is now "Max" because rename() changed it. The output reflects the updated state: "Max says Woof!".',
            highlightLines: [13],
            activeLine: 13,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'bark-2', name: 'bark()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Max">', scope: 'global', category: 'variable' },
                { name: 'self', value: '<Dog "Max">', scope: 'local', category: 'parameter' },
                { name: 'self.name', value: '"Max"', scope: 'local', category: 'variable' },
            ],
            output: ['Rex says Woof!', 'Max says Woof!'],
        },
        {
            title: 'Summary',
            description:
                'Methods are functions inside a class that operate on a specific object via "self". They can read instance variables (bark reads self.name) and modify them (rename writes self.name). This is how objects get behavior.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'my_dog', value: '<Dog "Max">', scope: 'global', category: 'variable' },
            ],
            output: ['Rex says Woof!', 'Max says Woof!'],
        },
    ],
};

const MethodsAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default MethodsAnimation;
