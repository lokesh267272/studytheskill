import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module1Telugu } from './data_module1_telugu';

const MODULE_TITLE = 'Module 1: Python Setup & Basics';

export const PYTHON_MODULE1_GOAL =
    'Remove fear and make beginners comfortable with Python.';

const module1Lessons: PythonLesson[] = [
    {
        id: 'py-m1-l1',
        title: 'What is Programming?',
        slug: 'what-is-programming',
        explanation:
            'Programming means giving clear, step-by-step instructions to a computer so it can solve a problem. It is mostly about thinking logically and breaking big tasks into small actions.',
        keyPoints: [
            'Code is a set of instructions.',
            'Computers follow instructions exactly as written.',
            'Programming is problem-solving, not memorizing syntax.'
        ],
        hasEditor: false,
        animationType: 'instruction-flow'
    },
    {
        id: 'py-m1-l2',
        title: 'What is Python?',
        slug: 'what-is-python',
        explanation:
            'Python is a beginner-friendly programming language known for clean, readable syntax. It is widely used in automation, web apps, data science, AI, and scripting.',
        keyPoints: [
            'Python code is easy to read.',
            'It works on Windows, macOS, and Linux.',
            'One language can be used in many career paths.'
        ],
        hasEditor: true,
        starterCode: 'minutes = 3\nprint(minutes * 60)',
        expectedOutput: '180',
        animationType: 'what-is-python'
    },
    {
        id: 'py-m1-l3',
        title: 'Installing Python',
        slug: 'installing-python',
        explanation:
            'Install Python from the official website and verify installation from the terminal. This one-time setup prepares your machine for all upcoming lessons.',
        keyPoints: [
            'Use python.org or your system package manager.',
            'On Windows, enable the PATH option if the installer offers it.',
            'Verify with: python --version (or python3 --version).'
        ],
        hasEditor: false,
        animationType: 'installation-process'
    },
    {
        id: 'py-m1-l4',
        title: 'Running Python (Interactive Mode)',
        slug: 'running-python-interactive-mode',
        explanation:
            'Interactive mode (REPL) lets you type Python one line at a time and see instant results. It is perfect for quick experiments and learning basics without creating files.',
        keyPoints: [
            'Start REPL using python or python3 in terminal.',
            'A complete expression echoes its value at the prompt. In a script, use print() to display it.',
            'Type exit() at the prompt to leave the REPL.'
        ],
        hasEditor: true,
        starterCode: 'print(2 + 3)\nprint("Welcome to Python!")',
        expectedOutput: '5\nWelcome to Python!',
        animationType: 'terminal-live'
    },
    {
        id: 'py-m1-l5',
        title: 'Running a .py File',
        slug: 'running-a-py-file',
        explanation:
            'A .py file stores Python code so you can run it again and share it with others. This is how real projects are organized beyond quick REPL testing.',
        keyPoints: [
            'Save code in a file ending with .py.',
            'Run from terminal using: python filename.py.',
            'File execution is repeatable and easier to maintain.'
        ],
        hasEditor: true,
        starterCode: 'name = "Learner"\nprint("Hello,", name)',
        expectedOutput: 'Hello, Learner',
        animationType: 'file-to-terminal'
    },
    {
        id: 'py-m1-l6',
        title: 'First Program - print("Hello")',
        slug: 'first-program-print-hello',
        explanation:
            'Your first Python program usually prints text to the screen using print(). This small win builds confidence and shows that you can already run working code.',
        keyPoints: [
            'print() displays output on screen.',
            'Text values are written inside quotes.',
            'Small first programs reduce beginner fear quickly.'
        ],
        hasEditor: true,
        starterCode: 'print("Hello")',
        expectedOutput: 'Hello',
        animationType: 'code-breakdown'
    },
    {
        id: 'py-m1-l7',
        title: 'Understanding Syntax (Indentation Basics)',
        slug: 'understanding-syntax-indentation-basics',
        explanation:
            'Python uses indentation (spaces at line start) to define code blocks. Correct indentation is required for if statements, loops, and functions.',
        keyPoints: [
            'Indentation is part of Python syntax.',
            'Use consistent spaces (commonly 4 spaces).',
            'Wrong indentation causes syntax errors.'
        ],
        hasEditor: true,
        starterCode:
            'ready = True\n\nif ready:\n    print("Python reads this block.")\nprint("Program finished.")',
        expectedOutput: 'Python reads this block.\nProgram finished.',
        animationType: 'indentation-visualizer'
    },
    {
        id: 'py-m1-l8',
        title: 'Comments',
        slug: 'comments',
        explanation:
            'Comments are notes in code for humans and are ignored by Python when running. They help explain intent, steps, and reminders.',
        keyPoints: [
            'Single-line comments start with #.',
            'Inline comments can be placed after code.',
            'Good comments improve readability and teamwork.'
        ],
        hasEditor: true,
        starterCode:
            '# This is a single-line comment.\nmessage = "Practice daily"  # Inline comment\nprint(message)',
        expectedOutput: 'Practice daily',
        animationType: 'comment-ignore'
    },
    {
        id: 'py-m1-l9',
        title: 'Practice Exercises',
        slug: 'practice-exercises',
        explanation:
            'Practice turns theory into comfort. Complete these tiny tasks to build confidence with printing, variables, comments, and indentation.',
        keyPoints: [
            'Start from small tasks and finish each one.',
            'Run often and fix errors calmly.',
            'Confidence grows through repetition.'
        ],
        hasEditor: false,
        practice: {
            title: 'Module 1 Practice Set',
            instructions:
                'Solve these in order. Keep code simple and readable.',
            exercises: [
                {
                    id: 'py-m1-p1',
                    prompt: 'Print "Your Name Here" first. Then replace it with your own name.',
                    starterCode: "# Display your name here",
                    explanation: "Quotes tell Python to use the characters as text. Replace the sample name with your own.",
                    solution: 'print("Your Name Here")',
                    expectedOutput: 'Your Name Here',
                    hint: 'Replace the text inside quotes with your name.'
                },
                {
                    id: 'py-m1-p2',
                    prompt: 'Create a variable called language with value "Python" and print it.',
                    starterCode: "language = \"Python\"\n# Display the value stored in language",
                    explanation: "Printing the variable reads its value. Quoting its name would display the word language.",
                    solution: 'language = "Python"\nprint(language)',
                    expectedOutput: 'Python',
                    hint: 'Variables store values without quotes around variable names.'
                },
                {
                    id: 'py-m1-p3',
                    prompt: 'Add 7 and 5, store in total, then print total.',
                    starterCode: "total = 7 + 5\n# Display the total",
                    explanation: "The addition happens before assignment. Printing total displays 12.",
                    solution: 'total = 7 + 5\nprint(total)',
                    expectedOutput: '12',
                    hint: 'Use + for addition.'
                },
                {
                    id: 'py-m1-p4',
                    prompt: 'If score is at least 50, print "Pass"; otherwise print "Try Again".',
                    starterCode: "score = 60\n# Choose a message using the threshold 50",
                    explanation: "The >= test includes 50. Try 49 to exercise the other branch, then check 50 and 51.",
                    solution:
                        'score = 60\nif score >= 50:\n    print("Pass")\nelse:\n    print("Try Again")',
                    expectedOutput: 'Pass',
                    hint: 'Keep indentation consistent inside if and else blocks.'
                }
            ]
        },
        animationType: 'practice-mode'
    }
];

export const PYTHON_MODULE1: Module = {
    id: 'py-m1',
    title: MODULE_TITLE,
    priority: 1,
    topics: module1Lessons
};

// Merge Telugu content
PYTHON_MODULE1.topics = PYTHON_MODULE1.topics.map(topic => ({
    ...topic,
    telugu: module1Telugu[topic.id]
}));
