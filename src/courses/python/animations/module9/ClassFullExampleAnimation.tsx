"use client";

import React from 'react';
import FunctionStepVisualizer from '../module8/shared/FunctionStepVisualizer';
import type { VisualizerConfig } from '../module8/shared/FunctionStepVisualizer';

const config: VisualizerConfig = {
    title: 'Putting It All Together — BankAccount',
    code: [
        'class BankAccount:',
        '    def __init__(self, owner, balance=0):',
        '        self.owner = owner',
        '        self.balance = balance',
        '',
        '    def deposit(self, amount):',
        '        self.balance += amount',
        '        print(f"Deposited {amount}")',
        '',
        '    def get_balance(self):',
        '        return self.balance',
        '',
        'acc = BankAccount("Alice", 100)',
        'acc.deposit(50)',
        'print(acc.get_balance())',
    ],
    steps: [
        {
            title: 'The BankAccount Class',
            description:
                'This class combines everything: __init__ for setup, instance variables (owner, balance), methods for behavior (deposit, get_balance), and self to tie it all together. Let\'s trace it.',
            highlightLines: [0, 1, 2, 3, 5, 6, 7, 9, 10],
            activeLine: 0,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
        },
        {
            title: 'BankAccount("Alice", 100)',
            description:
                'We call the class to create a new object. Python creates an empty object, then calls __init__(self, "Alice", 100). Note: balance has a default of 0, but we pass 100 to override it.',
            highlightLines: [12],
            activeLine: 12,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'init', name: '__init__()', status: 'active' },
            ],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'self', value: '<BankAccount>', scope: 'local', category: 'parameter' },
                { name: 'owner', value: '"Alice"', scope: 'local', category: 'parameter', highlight: true },
                { name: 'balance', value: '100', scope: 'local', category: 'parameter', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'call', label: '__init__(self, "Alice", 100)' },
        },
        {
            title: 'Instance Variables Initialized',
            description:
                '__init__ stores owner="Alice" and balance=100 on the object via self. The object is now fully initialized and stored in "acc".',
            highlightLines: [2, 3],
            activeLine: 3,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable', highlight: true },
                { name: 'acc.owner', value: '"Alice"', scope: 'global', category: 'variable', highlight: true },
                { name: 'acc.balance', value: '100', scope: 'global', category: 'variable', highlight: true },
            ],
            output: [],
            flowIndicator: { type: 'return', label: 'Object ready → acc' },
        },
        {
            title: 'acc.deposit(50)',
            description:
                'deposit() is called on acc. Python passes acc as "self" and 50 as "amount". Inside: self.balance += amount → 100 + 50 = 150.',
            highlightLines: [13],
            activeLine: 13,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'deposit', name: 'deposit()', status: 'active' },
            ],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable' },
                { name: 'acc.owner', value: '"Alice"', scope: 'global', category: 'variable' },
                { name: 'acc.balance', value: '150', scope: 'global', category: 'variable', highlight: true },
                { name: 'self', value: 'acc', scope: 'local', category: 'parameter' },
                { name: 'amount', value: '50', scope: 'local', category: 'parameter' },
            ],
            output: [],
            flowIndicator: { type: 'call', label: 'self = acc, amount = 50' },
        },
        {
            title: 'deposit() prints confirmation',
            description:
                'The method prints "Deposited 50" to confirm the transaction. acc.balance is now 150.',
            highlightLines: [7],
            activeLine: 7,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'deposit', name: 'deposit()', status: 'active' },
            ],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable' },
                { name: 'acc.balance', value: '150', scope: 'global', category: 'variable' },
                { name: 'self', value: 'acc', scope: 'local', category: 'parameter' },
                { name: 'amount', value: '50', scope: 'local', category: 'parameter' },
            ],
            output: ['Deposited 50'],
        },
        {
            title: 'acc.get_balance()',
            description:
                'get_balance() reads self.balance and returns it. self is acc, so self.balance is 150. The returned value 150 is printed.',
            highlightLines: [14],
            activeLine: 14,
            callStack: [
                { id: 'global', name: '<module>', status: 'idle' },
                { id: 'getbal', name: 'get_balance()', status: 'active' },
            ],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable' },
                { name: 'acc.balance', value: '150', scope: 'global', category: 'variable' },
                { name: 'self', value: 'acc', scope: 'local', category: 'parameter' },
                { name: 'return', value: '150', scope: 'local', category: 'return', highlight: true },
            ],
            output: ['Deposited 50'],
            flowIndicator: { type: 'return', label: 'Returning 150' },
        },
        {
            title: 'Final Output',
            description:
                'print() outputs 150 — the current balance. The full flow: class defined → object created via __init__ → method modifies state → method reads state.',
            highlightLines: [14],
            activeLine: 14,
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable' },
                { name: 'acc.owner', value: '"Alice"', scope: 'global', category: 'variable' },
                { name: 'acc.balance', value: '150', scope: 'global', category: 'variable' },
            ],
            output: ['Deposited 50', '150'],
        },
        {
            title: 'Summary: OOP in Action',
            description:
                'A class groups data (instance variables) and behavior (methods) into one unit. Objects are independent instances. __init__ sets up data, methods operate on it through self. This pattern — encapsulating state and behavior — is Object-Oriented Programming.',
            highlightLines: [],
            callStack: [{ id: 'global', name: '<module>', status: 'active' }],
            variables: [
                { name: 'BankAccount', value: '<class>', scope: 'global', category: 'variable' },
                { name: 'acc', value: '<BankAccount>', scope: 'global', category: 'variable' },
                { name: 'acc.owner', value: '"Alice"', scope: 'global', category: 'variable' },
                { name: 'acc.balance', value: '150', scope: 'global', category: 'variable' },
            ],
            output: ['Deposited 50', '150'],
        },
    ],
};

const ClassFullExampleAnimation: React.FC = () => <FunctionStepVisualizer config={config} />;
export default ClassFullExampleAnimation;
