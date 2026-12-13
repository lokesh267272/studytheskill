import { FlashCard } from '../../../types';

export const FLASHCARDS: FlashCard[] = [
    { category: 'Basics', front: 'Data Independence', back: 'Ability to modify schema at one level without changing the level above it.' },
    { category: 'ACID', front: 'Atomicity', back: 'All or Nothing. Transaction happens completely or not at all.' },
    { category: 'ACID', front: 'Durability', back: 'Committed data is saved permanently, even after power loss.' },
    { category: 'Keys', front: 'Candidate Key', back: 'Minimal super key. Can become Primary Key.' },
    { category: 'Keys', front: 'Foreign Key', back: 'Maintains referential integrity between two tables.' },
    { category: 'ER Model', front: 'Weak Entity', back: 'Entity with no PK. Represented by Double Rectangle.' },
    { category: 'ER Model', front: 'Derived Attribute', back: 'Calculated from another attribute. Dashed Oval.' },
    { category: 'Normal Forms', front: '1NF', back: 'Atomic Values only (No lists in cells).' },
    { category: 'Normal Forms', front: '2NF', back: '1NF + No Partial Dependency.' },
    { category: 'Normal Forms', front: '3NF', back: '2NF + No Transitive Dependency.' },
    { category: 'Normal Forms', front: 'BCNF', back: 'Every nontrivial functional dependency has a superkey on the left.' },
    { category: 'Normal Forms', front: '4NF', back: 'BCNF + No Multi-valued Dependencies (Independent Lists).' },
    { category: 'Normal Forms', front: '5NF', back: '4NF + No Join Dependency (Lossless 3-way split).' },
    { category: 'Joins', front: 'Left Outer Join', back: 'Returns ALL rows from Left table + Matches from Right.' },
    { category: 'Languages', front: 'DDL', back: 'Create, Alter, Drop, Truncate (Structure).' },
    { category: 'Triggers', front: 'Trigger', back: 'Code that runs automatically on Insert/Update/Delete.' },
];
