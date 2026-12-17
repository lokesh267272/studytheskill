import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module4Telugu } from './data_module4_telugu';

const MODULE_TITLE = 'Module 4: Operators';

export const PYTHON_MODULE4_GOAL =
    'Master Python operators to perform calculations and manipulate data.';

const module4Lessons: PythonLesson[] = [
    {
        id: 'py-m4-l1',
        title: 'Arithmetic Operators',
        slug: 'arithmetic-operators',
        explanation:
            'Arithmetic operators let you perform mathematical calculations in Python, just like a calculator. Python supports seven arithmetic operators: addition (+), subtraction (−), multiplication (*), division (/), floor division (//), modulus (%), and exponentiation (**). With integers, / gives a float and // rounds the quotient down toward negative infinity. With a float operand, // gives a float such as 3.0. The modulus operator gives the remainder after division, and exponentiation raises a number to a power.',
        keyPoints: [
            '+ adds two numbers: 5 + 3 → 8.',
            '- subtracts: 10 - 4 → 6.',
            '* multiplies: 3 * 7 → 21.',
            '/ divides and always returns a float: 10 / 3 → 3.333…',
            '// rounds down. Compare 10 // 3 = 3 with -10 // 3 = -4.',
            '% gives the remainder (modulus): 10 % 3 → 1.',
            '** raises to a power (exponentiation): 2 ** 4 → 16.'
        ],
        hasEditor: false,
        animationType: 'arithmetic-operators'
    },
    {
        id: 'py-m4-l2',
        title: 'Assignment Operators',
        slug: 'assignment-operators',
        explanation:
            'Assignment operators store or update values in variables. The basic assignment operator (=) binds a value to a name, while compound assignment operators like +=, -=, *=, /=, //=, %=, and **= perform an arithmetic operation and reassign the result in one step. For example, x += 5 is shorthand for x = x + 5. These operators make your code shorter and more readable.',
        keyPoints: [
            '= assigns a value to a variable: x = 10.',
            '+= adds and reassigns: x += 3 means x = x + 3.',
            '-= subtracts and reassigns: x -= 2 means x = x - 2.',
            '*= multiplies and reassigns: x *= 4 means x = x * 4.',
            '/= divides and reassigns (result is float): x /= 2 means x = x / 2.',
            '//= floor-divides and reassigns: x //= 3 means x = x // 3.',
            '%= gives remainder and reassigns: x %= 3 means x = x % 3.',
            '**= raises to power and reassigns: x **= 2 means x = x ** 2.'
        ],
        hasEditor: false,
        animationType: 'assignment-operators'
    },
    {
        id: 'py-m4-l3',
        title: 'Comparison Operators',
        slug: 'comparison-operators',
        explanation:
            'Comparison operators compare two values and return a boolean result — either True or False. Python provides six comparison operators: equal to (==), not equal to (!=), greater than (>), less than (<), greater than or equal to (>=), and less than or equal to (<=). They are essential for making decisions in your code with if statements and loops.',
        keyPoints: [
            '== checks if two values are equal: 5 == 5 → True.',
            '!= checks if two values are not equal: 5 != 3 → True.',
            '> checks if left is greater: 10 > 3 → True.',
            '< checks if left is smaller: 3 < 10 → True.',
            '>= checks greater than or equal: 5 >= 5 → True.',
            '<= checks less than or equal: 3 <= 10 → True.',
            'All comparison operators return a bool (True or False).'
        ],
        hasEditor: false,
        animationType: 'comparison-operators'
    },
    {
        id: 'py-m4-l4',
        title: 'Logical Operators',
        slug: 'logical-operators',
        explanation:
            'Logical operators combine multiple boolean expressions into one. Python has three logical operators: and, or, and not. The "and" operator returns True only if both conditions are True. The "or" operator returns True if at least one condition is True. The "not" operator reverses a boolean value — True becomes False and False becomes True. These operators are the building blocks of complex decision-making in your code.',
        keyPoints: [
            'and returns True only when both sides are True.',
            'or returns True when at least one side is True.',
            'not flips a boolean: not True → False.',
            'With other values, and and or return one of the operands. For example, 0 or 7 returns 7.',
            'They are commonly used in if statements to check multiple conditions.',
            'Python evaluates left to right and uses short-circuit evaluation.'
        ],
        hasEditor: false,
        animationType: 'logical-operators'
    },
    {
        id: 'py-m4-l5',
        title: 'Bitwise Operators',
        slug: 'bitwise-operators',
        explanation:
            'Bitwise operators work directly on the binary (bit-level) representation of integers. Python supports six bitwise operators: AND (&), OR (|), XOR (^), NOT (~), left shift (<<), and right shift (>>). These operators manipulate individual bits, making them useful for low-level programming, flags, permissions, and performance-critical code.',
        keyPoints: [
            '& (AND) sets a bit to 1 only if both bits are 1: 5 & 3 → 1.',
            '| (OR) sets a bit to 1 if either bit is 1: 5 | 3 → 7.',
            '^ (XOR) sets a bit to 1 if the bits are different: 5 ^ 3 → 6.',
            '~ (NOT) flips all bits (bitwise complement): ~5 → -6.',
            '<< (Left Shift) shifts bits left, multiplying by 2 per position: 5 << 1 → 10.',
            '>> (Right Shift) shifts bits right, floor-dividing by 2 per position: 5 >> 1 → 2.',
            'Bitwise operators only work on integers, not floats.'
        ],
        hasEditor: false,
        animationType: 'bitwise-operators'
    },
    {
        id: 'py-m4-l6',
        title: 'Bitwise Lab — Interactive',
        slug: 'bitwise-lab-interactive',
        explanation:
            'Put your bitwise knowledge into practice with this interactive lab. Toggle individual bits, choose an operator, and watch the CPU process each bit position step by step. The visualizer shows Input A and Input B in binary, highlights the current processing bit, and displays the result alongside live Python code and a truth table. Experiment with AND, OR, XOR, NOT, left shift, and right shift to build deep intuition for how bitwise operations work at the hardware level.',
        keyPoints: [
            'Toggle individual bits by clicking to set values for Input A and Input B.',
            'Select any of the 6 bitwise operators to see results update in real time.',
            'Step through bit-by-bit processing with play/pause and skip controls.',
            'View the equivalent Python code and output as you manipulate bits.',
            'Truth table highlights the current bit combination being processed.',
            'Shift operators include a slider to control the shift amount (1–7).'
        ],
        hasEditor: false,
        animationType: 'bitwise-lab-interactive'
    },
    {
        id: 'py-m4-l7',
        title: 'Logical Lab — Interactive',
        slug: 'logical-lab-interactive',
        explanation:
            'Experiment with Python logical operators in this interactive lab. Set Input A and Input B to True or False, choose and, or, or not, and see the result update instantly. The live Python code and truth table show exactly how each operator behaves, helping you build intuition for conditionals and boolean logic.',
        keyPoints: [
            'Toggle Input A and Input B between True and False.',
            'Select and, or, or not to see the result in real time.',
            'Truth table highlights the current row and shows all combinations.',
            'Python code preview reflects the current expression and result.',
            'For not, only Input A is used; Input B is disabled.'
        ],
        hasEditor: false,
        animationType: 'logical-lab-interactive'
    }
];

export const PYTHON_MODULE4: Module = {
    id: 'py-m4',
    title: MODULE_TITLE,
    priority: 4,
    topics: module4Lessons
};

// Merge Telugu content
PYTHON_MODULE4.topics = PYTHON_MODULE4.topics.map(topic => ({
    ...topic,
    telugu: module4Telugu[topic.id]
}));
