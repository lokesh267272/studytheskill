import { Module } from '../../../types';
import { PythonLesson } from '../types';
import { module7Telugu } from './data_module7_telugu';

const MODULE_TITLE = 'Module 7: Lists, Tuples, Sets & Dictionaries';

export const PYTHON_MODULE7_GOAL =
    'Understand and use Python Lists, Tuples, Sets, and Dictionaries for robust data management.';

const module7Lessons: PythonLesson[] = [
    {
        id: 'py-m7-l1',
        title: 'Introduction to Lists',
        slug: 'introduction-to-lists',
        explanation: 'A list in Python is an ordered, mutable collection of items that can contain multiple data types. Elements in a list are indexed starting from 0, allowing you to access, modify, and manage sequences of data efficiently.',
        keyPoints: [
            'Lists are created using square brackets [].',
            'List items are ordered and changeable (mutable).',
            'Lists can contain items of different data types (e.g., integers, strings, floats).'
        ],
        hasEditor: true,
        starterCode: 'my_list = [42, "apple", 3.14]\nprint(my_list[0])\nprint(my_list[1])\nprint(my_list[2])',
        expectedOutput: '42\napple\n3.14',
        animationType: 'list-animation'
    },
    {
        id: 'py-m7-l1b',
        title: 'Python List Methods',
        slug: 'python-list-methods',
        explanation: 'Lists in Python come with several built-in methods that allow you to modify them in-place. Methods like `append()`, `insert()`, `pop()`, and `remove()` alter the original list directly without creating a new one.',
        keyPoints: [
            '.append(value): Adds a single element to the end of the list.',
            '.insert(index, value): Inserts an element at a specified position, shifting other elements to the right.',
            '.pop([index]): Removes and returns the element at the specified index. If no index is provided, it removes and returns the last item.',
            '.remove(value): Searches the list and removes the first occurrence of the specified value.'
        ],
        hasEditor: true,
        starterCode: 'nums = [10, 20]\nnums.append(30)\nnums.insert(1, 15)\nnums.pop()\nnums.remove(15)\nprint(nums)',
        expectedOutput: '[10, 20]',
        animationType: 'list-methods-animation'
    },
    {
        id: 'py-m7-l2',
        title: 'Introduction to Tuples',
        slug: 'introduction-to-tuples',
        explanation: 'A tuple in Python is an ordered collection of items similar to a list, but it is immutable. This means once a tuple is created, its elements cannot be changed, added, or removed. Tuples are generally faster than lists and serve to protect data from accidental modification.',
        keyPoints: [
            'Tuples are created using parentheses ().',
            'Tuple items are ordered and unchangeable (immutable).',
            'Tuples can contain items of different data types.'
        ],
        hasEditor: true,
        starterCode: 'my_tuple = (10, "hello", 3.14)\nprint(my_tuple[0])\n# my_tuple[0] = 99 # Uncommenting this line causes a TypeError',
        expectedOutput: '10',
        animationType: 'tuple-animation'
    },
    {
        id: 'py-m7-l2b',
        title: 'Python Tuple Methods',
        slug: 'python-tuple-methods',
        explanation: 'Because tuples in Python are immutable (meaning they cannot be changed after creation), they lack the extensive modification methods that lists have, such as `append()`, `remove()`, or `insert()`. Python provides only two built-in methods for tuples, strictly designed for searching: `count()` and `index()`.',
        keyPoints: [
            '.count(value): Searches the tuple and returns the number of times a specified value appears.',
            '.index(value): Finds the first occurrence of the specified value and returns its index position.',
            'Using methods that modify an object (like .append) will raise an AttributeError on a tuple.'
        ],
        hasEditor: true,
        starterCode: 'nums = (10, 20, 10, 30)\nprint("Count of 10:", nums.count(10))\nprint("Index of 30:", nums.index(30))\n# nums.append(40) # Uncommenting this line causes an AttributeError',
        expectedOutput: 'Count of 10: 2\nIndex of 30: 3',
        animationType: 'tuple-methods-animation'
    },
    {
        id: 'py-m7-l3',
        title: 'Introduction to Sets',
        slug: 'introduction-to-sets',
        explanation: 'A set in Python is an unordered collection of unique elements. Sets automatically remove duplicate values and do not record element position or order of insertion. You cannot access items in a set using an index.',
        keyPoints: [
            'Use {1, 2} for a nonempty set and set() for an empty set. Empty braces {} create a dictionary. Printed order can vary.',
            'Sets automatically remove duplicates.',
            'Elements in a set are unordered, meaning you cannot use index numbers (like my_set[0]) to access them.'
        ],
        hasEditor: true,
        starterCode: 'my_set = {42, "apple", 42}\nprint(len(my_set))\nprint(42 in my_set)\n# print(my_set[0]) # Uncommenting this line causes a TypeError',
        expectedOutput: '2\nTrue',
        animationType: 'set-animation'
    },
    {
        id: 'py-m7-l3b',
        title: 'Python Set Methods',
        slug: 'python-set-methods',
        explanation: 'Because sets are unordered pools of data, methods that modify them do not rely on indices. You can add or remove elements, but remember that sets strictly enforce uniqueness, so intentionally adding a duplicate value will have no effect. Some of the most common set methods are `add()`, `remove()`, and `clear()`.',
        keyPoints: [
            '.add(value): Drops a new element anywhere into the pool. If the value already exists, no change occurs.',
            '.remove(value): Searches the pool and deletes the exact value. Raises a KeyError if the item does not exist.',
            '.clear(): Instantly empties the entire set, removing all elements at once.'
        ],
        hasEditor: true,
        starterCode: 'my_set = {10, 20}\nmy_set.add(30)\nmy_set.add(10) # Duplicate, won\'t be added\nmy_set.remove(20)\nprint("Remaining values:", sorted(my_set))\nmy_set.clear()\nprint("After clear:", my_set)',
        expectedOutput: 'Remaining values: [10, 30]\nAfter clear: set()',
        animationType: 'set-methods-animation'
    },
    {
        id: 'py-m7-l4',
        title: 'Introduction to Dictionaries',
        slug: 'introduction-to-dictionaries',
        explanation: 'A dictionary in Python is a mutable, ordered (as of Python 3.7) collection of key-value pairs. Instead of using numerical indices (like 0, 1, 2) to access elements like lists do, dictionaries use unique "keys" to map to specific "values". This makes retrieving, adding, and modifying data incredibly fast.',
        keyPoints: [
            'Dictionaries are created using curly braces {} containing key: value pairs.',
            'Access elements using their unique key inside square brackets (e.g., my_dict["name"]).',
            'Dictionaries are mutable; you can update values by re-assigning them to an existing key (e.g., my_dict["age"] = 26).'
        ],
        hasEditor: true,
        starterCode: 'my_dict = {"name": "Bob", "age": 25}\nprint(my_dict["name"])\nmy_dict["age"] = 26\nprint(my_dict["age"])',
        expectedOutput: "Bob\n26",
        animationType: 'dict-animation'
    },
    {
        id: 'py-m7-l4b',
        title: 'Python Dictionary Methods',
        slug: 'python-dictionary-methods',
        explanation: 'Dictionaries come with robust methods to safely modify and access key-value pairs without directly relying on bracket notation `[]` which could crash your program if a key is missing. Key methods include `.update()`, `.get()`, `.pop()`, and `.clear()`.',
        keyPoints: [
            '.update({key: value}): Merges new key-value pairs in. Useful for adding new data or overriding existing values.',
            '.get(key, [default]): Safely retrieves a value for a key. If the key is missing, it returns `None` (or a specified default) rather than crashing.',
            '.pop(key): Extacts and returns the value of a specific key, deleting the key-value pair from the dictionary.',
            '.clear(): Instantly removes all key-value mappings, resulting in an empty dictionary `{}`.'
        ],
        hasEditor: true,
        starterCode: 'student = {"name": "Alice"}\nstudent.update({"age": 20})\nprint("Age:", student.get("age"))\nprint("Grade:", student.get("grade", "Not set"))\nstudent.pop("name")\nprint("After pop:", student)',
        expectedOutput: "Age: 20\nGrade: Not set\nAfter pop: {'age': 20}",
        animationType: 'dict-methods-animation'
    }
];

export const PYTHON_MODULE7: Module = {
    id: 'py-m7',
    title: MODULE_TITLE,
    priority: 7,
    topics: module7Lessons
};

// Merge Telugu content
PYTHON_MODULE7.topics = PYTHON_MODULE7.topics.map(topic => ({
    ...topic,
    telugu: module7Telugu[topic.id]
}));
