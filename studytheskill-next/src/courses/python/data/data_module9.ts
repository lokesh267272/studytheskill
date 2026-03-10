import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module9Telugu } from './data_module9_telugu';

const MODULE_TITLE = 'Module 9: Classes & Objects';

export const PYTHON_MODULE9_GOAL =
    'Understand how Python uses classes as blueprints to create objects, and how objects store data and behavior together.';

const module9Lessons: PythonLesson[] = [
    {
        id: 'py-m9-l1',
        title: 'What is a Class?',
        slug: 'what-is-a-class',
        explanation:
            'A class is a blueprint or template for creating objects. It defines a set of attributes (data) and methods (behavior) that the objects created from the class will have. Classes let you model real-world concepts in your code.',
        keyPoints: [
            'A class is defined using the `class` keyword followed by the class name (conventionally in PascalCase).',
            'A class body contains method definitions and optionally class-level attributes.',
            'A class by itself does nothing until you create an object (instance) from it.',
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    sound = "Woof"\n\nprint(Dog)\nprint(type(Dog))',
        expectedOutput: "<class '__main__.Dog'>\n<class 'type'>",
        animationType: 'class-blueprint-animation',
    },
    {
        id: 'py-m9-l2',
        title: 'What is an Object?',
        slug: 'what-is-an-object',
        explanation:
            'An object is a specific instance created from a class. While a class is the blueprint, an object is a real thing built from that blueprint. Each object has its own copy of the data defined by the class.',
        keyPoints: [
            'An object is created by calling the class name with parentheses, like calling a function: `MyClass()`.',
            'Each object is a unique instance — multiple objects from the same class are independent of each other.',
            'You can verify an object\'s type using `type()` or `isinstance()`.',
        ],
        hasEditor: true,
        starterCode:
            'class Dog:\n    sound = "Woof"\n\nmy_dog = Dog()\nyour_dog = Dog()\n\nprint(type(my_dog))\nprint(my_dog is your_dog)',
        expectedOutput: "<class '__main__.Dog'>\nFalse",
        animationType: 'object-creation-animation',
    },
    {
        id: 'py-m9-l3',
        title: 'The __init__ Constructor',
        slug: 'init-constructor',
        explanation:
            'The `__init__` method is a special method that Python automatically calls every time you create a new object. It is used to initialize the object\'s attributes with starting values. Think of it as the "setup routine" for your new object.',
        keyPoints: [
            '`__init__` is called automatically when you create an object — you never call it directly.',
            'The first parameter of `__init__` is always `self`, which refers to the new object being created.',
            'Arguments passed during object creation (e.g., `Dog("Rex")`) are forwarded to `__init__` after `self`.',
        ],
        hasEditor: true,
        starterCode:
            'class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nmy_dog = Dog("Rex", 3)\nprint(my_dog.name)\nprint(my_dog.age)',
        expectedOutput: 'Rex\n3',
        animationType: 'init-constructor-animation',
    },
    {
        id: 'py-m9-l4',
        title: 'Instance Variables',
        slug: 'instance-variables',
        explanation:
            'Instance variables are attributes that belong to a specific object. Each object created from a class gets its own independent copy of instance variables. Changing one object\'s data does not affect another.',
        keyPoints: [
            'Instance variables are created by assigning to `self.variable_name` inside methods (usually `__init__`).',
            'Each object stores its own values — they are completely independent.',
            'Access instance variables using dot notation: `object.variable_name`.',
        ],
        hasEditor: true,
        starterCode:
            'class Dog:\n    def __init__(self, name):\n        self.name = name\n        self.tricks = []\n\na = Dog("Rex")\nb = Dog("Buddy")\na.tricks.append("roll over")\n\nprint(a.name, a.tricks)\nprint(b.name, b.tricks)',
        expectedOutput: "Rex ['roll over']\nBuddy []",
        animationType: 'instance-variables-animation',
    },
    {
        id: 'py-m9-l5',
        title: 'Methods',
        slug: 'methods',
        explanation:
            'Methods are functions defined inside a class. They describe the behaviors that objects of that class can perform. Methods can access and modify the object\'s instance variables through the `self` parameter.',
        keyPoints: [
            'Methods are defined with `def` inside the class body, just like regular functions.',
            'The first parameter of every method is `self`, which gives the method access to the calling object\'s data.',
            'You call a method using dot notation: `object.method_name()`.',
        ],
        hasEditor: true,
        starterCode:
            'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        print(self.name + " says Woof!")\n\n    def rename(self, new_name):\n        self.name = new_name\n\nmy_dog = Dog("Rex")\nmy_dog.bark()\nmy_dog.rename("Max")\nmy_dog.bark()',
        expectedOutput: 'Rex says Woof!\nMax says Woof!',
        animationType: 'methods-animation',
    },
    {
        id: 'py-m9-l6',
        title: 'The self Keyword',
        slug: 'the-self-keyword',
        explanation:
            'The `self` parameter is a reference to the current instance of the class. It is how a method knows which object\'s data to read or write. Python passes `self` automatically — you just need to include it as the first parameter.',
        keyPoints: [
            '`self` is not a keyword — it is a naming convention. You could technically name it anything, but `self` is universally used.',
            'When you call `obj.method()`, Python translates it to `ClassName.method(obj)` behind the scenes.',
            '`self` lets each object keep its own state separate from every other object.',
        ],
        hasEditor: true,
        starterCode:
            'class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def increment(self):\n        self.count += 1\n        return self.count\n\nc1 = Counter()\nc2 = Counter()\nprint(c1.increment())\nprint(c1.increment())\nprint(c2.increment())',
        expectedOutput: '1\n2\n1',
        animationType: 'self-keyword-animation',
    },
    {
        id: 'py-m9-l7',
        title: 'Putting It All Together',
        slug: 'classes-full-example',
        explanation:
            'Now that you understand classes, objects, __init__, instance variables, methods, and self, let\'s see how they all work together in a complete, realistic example.',
        keyPoints: [
            'A class encapsulates both data (instance variables) and behavior (methods) into a single unit.',
            'Objects created from the same class share the same structure but hold independent data.',
            'This pattern — grouping related data and behavior — is the foundation of Object-Oriented Programming (OOP).',
        ],
        hasEditor: true,
        starterCode:
            'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        print(f"Deposited {amount}")\n\n    def get_balance(self):\n        return self.balance\n\nacc = BankAccount("Alice", 100)\nacc.deposit(50)\nprint(acc.get_balance())',
        expectedOutput: 'Deposited 50\n150',
        animationType: 'class-full-example-animation',
    },
];

export const PYTHON_MODULE9: Module = {
    id: 'py-m9',
    title: MODULE_TITLE,
    priority: 9,
    topics: module9Lessons,
};

PYTHON_MODULE9.topics = PYTHON_MODULE9.topics.map(topic => ({
    ...topic,
    telugu: module9Telugu[topic.id]
}));
