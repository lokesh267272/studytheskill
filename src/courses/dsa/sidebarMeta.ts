import { Module } from '../../types';

const slugify = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const t = (id: string, moduleName: string, shortTitle: string) => ({
    id,
    title: shortTitle,
    slug: slugify(moduleName + '-' + shortTitle),
});

export const DSA_SIDEBAR_MODULES: Module[] = [
    {
        id: 'm1', title: 'Roadmap: Learning Path', priority: 1,
        topics: [
            t('roadmap-1', 'Roadmap: Learning Path', 'Learning Roadmap'),
        ]
    },
    {
        id: 'm2', title: 'Module 1: Time & Space Complexity', priority: 1,
        topics: [
            t('1', 'Module 1: Time & Space Complexity', '1. Time Complexity'),
            t('2', 'Module 1: Time & Space Complexity', '2. Space Complexity'),
            t('3', 'Module 1: Time & Space Complexity', '3. Best/Avg/Worst'),
            t('4', 'Module 1: Time & Space Complexity', '4. Recap'),
        ]
    },
    {
        id: 'm3', title: 'Module 2: Arrays', priority: 1,
        topics: [
            t('201', 'Module 2: Arrays', '1. What is an Array?'),
            t('202', 'Module 2: Arrays', '2. Operations'),
            t('203', 'Module 2: Arrays', '3. 1D & 2D'),
            t('204', 'Module 2: Arrays', '4. Static vs Dynamic'),
            t('205', 'Module 2: Arrays', '5. Summary'),
        ]
    },
    {
        id: 'm4', title: 'Module 3: Strings', priority: 1,
        topics: [
            t('301', 'Module 3: Strings', '1. What is a String?'),
            t('302', 'Module 3: Strings', '2. String vs Char Array'),
            t('303', 'Module 3: Strings', '3. String Operations'),
            t('304', 'Module 3: Strings', '4. Time & Space Complexity'),
            t('305', 'Module 3: Strings', '5. Mutable vs Immutable'),
            t('306', 'Module 3: Strings', '6. Classic Problems'),
            t('307', 'Module 3: Strings', '7. Summary & Pitfalls'),
        ]
    },
    {
        id: 'm5', title: 'Module 4: Linked Lists', priority: 1,
        topics: [
            t('401', 'Module 4: Linked Lists', '1. Introduction & Node Structure'),
            t('402', 'Module 4: Linked Lists', '2. Memory View'),
            t('403', 'Module 4: Linked Lists', '3. Types'),
            t('404', 'Module 4: Linked Lists', '4. Operations'),
            t('405', 'Module 4: Linked Lists', '5. Complexity Analysis'),
            t('406', 'Module 4: Linked Lists', '6. LL vs Array & Trade-offs'),
            t('407', 'Module 4: Linked Lists', '7. Summary & Pitfalls'),
        ]
    },
    {
        id: 'm6', title: 'Module 5: Stacks', priority: 1,
        topics: [
            t('501', 'Module 5: Stacks', '1. Intro & Terms'),
            t('502', 'Module 5: Stacks', '2. Operations'),
            t('503', 'Module 5: Stacks', '3. Under the Hood'),
            t('504', 'Module 5: Stacks', '4. Applications'),
            t('505', 'Module 5: Stacks', '5. Summary'),
        ]
    },
    {
        id: 'm7', title: 'Module 6: Queues', priority: 1,
        topics: [
            t('601', 'Module 6: Queues', '1. Intro & Terms'),
            t('602', 'Module 6: Queues', '2. Operations'),
            t('603', 'Module 6: Queues', '3. Implementation'),
            t('604', 'Module 6: Queues', '4. Types & Circular'),
            t('605', 'Module 6: Queues', '5. Applications'),
            t('606', 'Module 6: Queues', '6. Summary'),
        ]
    },
    {
        id: 'm8', title: 'Module 7: Trees', priority: 1,
        topics: [
            t('701', 'Module 7: Trees', '1. Intro & Definition'),
            t('702', 'Module 7: Trees', '2. Terms'),
            t('703', 'Module 7: Trees', '3. Binary Tree'),
            t('704', 'Module 7: Trees', '4. Types'),
            t('705', 'Module 7: Trees', '5. Traversals'),
            t('706', 'Module 7: Trees', '6. BST'),
            t('707', 'Module 7: Trees', '7. BST Search'),
            t('708', 'Module 7: Trees', '8. Time Complexity'),
            t('709', 'Module 7: Trees', '9. Space Complexity'),
            t('710', 'Module 7: Trees', '10. Comparison'),
            t('711', 'Module 7: Trees', '11. Pitfalls'),
            t('712', 'Module 7: Trees', '12. Summary'),
        ]
    },
    {
        id: 'm9', title: 'Module 8: Hashing', priority: 1,
        topics: [
            t('801', 'Module 8: Hashing', '1. Introduction'),
            t('802', 'Module 8: Hashing', '2. Hash Function & Collisions'),
            t('803', 'Module 8: Hashing', '3. Handling Collisions'),
            t('804', 'Module 8: Hashing', '4. Load Factor & Rehashing'),
            t('805', 'Module 8: Hashing', '5. Complexity'),
            t('806', 'Module 8: Hashing', '6. Comparison'),
            t('807', 'Module 8: Hashing', '7. Applications & Summary'),
        ]
    },
    {
        id: 'm10', title: 'Module 9: Searching', priority: 1,
        topics: [
            t('901', 'Module 9: Searching', '1. Introduction'),
            t('902', 'Module 9: Searching', '2. Linear Search'),
            t('903', 'Module 9: Searching', '3. Binary Search'),
            t('904', 'Module 9: Searching', '4. Space Complexity'),
            t('905', 'Module 9: Searching', '5. Comparison & Structures'),
            t('906', 'Module 9: Searching', '6. Pitfalls & Summary'),
        ]
    },
];
