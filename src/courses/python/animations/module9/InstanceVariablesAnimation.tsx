"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Instance Variables — Each Object Owns Its Data',
    code: [
        'class Dog:',
        '    def __init__(self, name):',
        '        self.name = name',
        '        self.tricks = []',
        '',
        'a = Dog("Rex")',
        'b = Dog("Buddy")',
        'a.tricks.append("roll over")',
        '',
        'print(a.name, a.tricks)',
        'print(b.name, b.tricks)',
    ],
    steps: [
        {
            title: 'The Class Blueprint',
            description:
                'Dog\'s __init__ creates two instance variables on every new object: "name" (from the argument) and "tricks" (an empty list). Each object gets its own independent copies.',
            highlightLines: [0, 1, 2, 3],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Creating Object "a" — Dog("Rex")',
            description:
                '__init__ runs for the new object: self.name is set to "Rex" and self.tricks is set to a brand-new empty list []. The initialized object is stored in variable "a".',
            highlightLines: [5],
            activeLine: 5,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init-a', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'self.name', value: '"Rex"', scope: 'local', category: 'variable', highlight: true },
                { name: 'self.tricks', value: '[]', scope: 'local', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Dog("Rex") → __init__' },
        },
        {
            title: 'Object "a" is Ready',
            description:
                'The Dog object with name="Rex" and tricks=[] is now stored in variable "a". This object has its own personal copy of both variables.',
            highlightLines: [5],
            activeLine: 5,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'return', label: 'Object ready → a' },
        },
        {
            title: 'Creating Object "b" — Dog("Buddy")',
            description:
                '__init__ runs again for a completely NEW object. self.name is set to "Buddy" and self.tricks to a new empty list []. This is a totally separate list from a\'s tricks.',
            highlightLines: [6],
            activeLine: 6,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init-b', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'self.name', value: '"Buddy"', scope: 'local', category: 'variable', highlight: true },
                { name: 'self.tricks', value: '[]', scope: 'local', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'Dog("Buddy") → __init__' },
        },
        {
            title: 'Two Independent Objects',
            description:
                'Now we have two Dog objects: "a" (Rex) and "b" (Buddy). They were created from the same class but hold completely independent data in their own instance variables.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'b', value: '<Dog "Buddy">', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'Modifying a\'s Tricks',
            description:
                'a.tricks.append("roll over") adds a trick to object "a" ONLY. Since each object owns its own list, object "b" is completely unaffected.',
            highlightLines: [7],
            activeLine: 7,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'a.tricks', value: '["roll over"]', scope: 'global', category: 'variable', highlight: true },
                { name: 'b', value: '<Dog "Buddy">', scope: 'global', category: 'variable' },
                { name: 'b.tricks', value: '[]', scope: 'global', category: 'variable' },
            ],
            output: [],
        },
        {
            title: 'Printing a\'s Data',
            description:
                'a.name is "Rex" and a.tricks is ["roll over"]. Object "a" reflects the modification we made.',
            highlightLines: [9],
            activeLine: 9,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'b', value: '<Dog "Buddy">', scope: 'global', category: 'variable' },
            ],
            output: ["Rex ['roll over']"],
        },
        {
            title: 'Printing b\'s Data — Untouched!',
            description:
                'b.name is "Buddy" and b.tricks is still []. Modifying "a" had zero effect on "b". Each object\'s instance variables are completely isolated — this is the core power of instance variables.',
            highlightLines: [10],
            activeLine: 10,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'b', value: '<Dog "Buddy">', scope: 'global', category: 'variable' },
            ],
            output: ["Rex ['roll over']", 'Buddy []'],
        },
        {
            title: 'Summary',
            description:
                'Instance variables (created via self.x = ...) belong to a specific object. Each object gets its own copy. Changing one object never affects another. This isolation is what makes objects safe and predictable.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'Dog', value: '<class Dog>', scope: 'global', category: 'variable' },
                { name: 'a', value: '<Dog "Rex">', scope: 'global', category: 'variable' },
                { name: 'b', value: '<Dog "Buddy">', scope: 'global', category: 'variable' },
            ],
            output: ["Rex ['roll over']", 'Buddy []'],
        },
    ],
};

const InstanceVariablesAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default InstanceVariablesAnimation;
