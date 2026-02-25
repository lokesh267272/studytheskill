import { Module } from '../../types';

export const DBMS_SIDEBAR_MODULES: Module[] = [
    {
        id: 'm0', title: 'Roadmap: Learning Path', priority: 1,
        topics: [
            { id: 't0-roadmap', title: 'DBMS Learning Roadmap', slug: 'dbms-learning-roadmap' },
        ]
    },
    {
        id: 'm1', title: 'Module 1: DBMS Basics', priority: 1,
        topics: [
            { id: 't1-0', title: 'What is DBMS?', slug: 'what-is-dbms' },
            { id: 't1-1', title: 'Data Abstraction & Independence', slug: 'data-abstraction-independence' },
            { id: 't1-2', title: 'Schema vs Instance', slug: 'schema-vs-instance' },
            { id: 't1-3', title: 'Types of Databases', slug: 'types-of-databases' },
            { id: 't1-4', title: 'DBMS Architecture', slug: 'dbms-architecture' },
            { id: 't1-5', title: 'Database Users', slug: 'database-users' },
        ]
    },
    {
        id: 'm2', title: 'Module 2: Keys', priority: 1,
        topics: [
            { id: 't2-1', title: 'Primary & Foreign Keys', slug: 'primary-foreign-keys' },
            { id: 't2-2', title: 'Super Key vs Candidate Key', slug: 'super-key-candidate-key' },
        ]
    },
    {
        id: 'm3', title: 'Module 3: ER Model (Detailed)', priority: 1,
        topics: [
            { id: 't3-1', title: 'ER Symbols & Attributes', slug: 'er-symbols-attributes' },
            { id: 't3-2', title: 'Advanced Attributes', slug: 'advanced-attributes' },
            { id: 't3-3', title: 'Relationships & Weak Entities', slug: 'relationships-weak-entities' },
        ]
    },
    {
        id: 'm4', title: 'Module 4: Normalization (Simplified)', priority: 1,
        topics: [
            { id: 't4-1', title: '1NF (Atomicity)', slug: '1nf-atomicity' },
            { id: 't4-2', title: '2NF (No Half-Key Dependency)', slug: '2nf-partial-dependency' },
            { id: 't4-3', title: '3NF (No Chain Reactions)', slug: '3nf-transitive-dependency' },
            { id: 't4-4', title: 'BCNF (Strong 3NF)', slug: 'bcnf-strong-3nf' },
            { id: 't4-5', title: '4NF (No Multi-Valued Facts)', slug: '4nf-multi-valued-dependency' },
            { id: 't4-6', title: '5NF (Project-Join)', slug: '5nf-project-join' },
        ]
    },
    {
        id: 'm5', title: 'Module 5: Transactions', priority: 2,
        topics: [
            { id: 't5-1', title: 'ACID Properties', slug: 'acid-properties' },
            { id: 't5-2', title: 'Transaction States', slug: 'transaction-states' },
        ]
    },
    {
        id: 'm6', title: 'Module 6: SQL Basics', priority: 2,
        topics: [
            { id: 't6-1', title: 'Select, Where, Order By', slug: 'sql-select-where' },
            { id: 't6-2', title: 'Group By vs Having', slug: 'group-by-having' },
        ]
    },
    {
        id: 'm7', title: 'Module 7: Joins', priority: 2,
        topics: [
            { id: 't7-1', title: 'Inner, Left, Right, Full Joins', slug: 'joins-types' },
        ]
    },
    {
        id: 'm8', title: 'Module 8: Indexing', priority: 3,
        topics: [
            { id: 't8-1', title: 'Clustered vs Non-Clustered', slug: 'indexing-clustered-non-clustered' },
        ]
    },
    {
        id: 'm9', title: 'Module 9: DB Languages', priority: 3,
        topics: [
            { id: 't9-1', title: 'DDL, DML, DCL, TCL', slug: 'db-languages-ddl-dml' },
        ]
    },
    {
        id: 'm10', title: 'Module 10: Triggers', priority: 3,
        topics: [
            { id: 't10-1', title: 'Triggers & Cursors', slug: 'triggers-cursors' },
        ]
    },
];
