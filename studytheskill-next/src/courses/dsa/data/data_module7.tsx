import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    TreeHierarchy,
    TreeTerminology,
    TreeTypes,
    TraversalVisualizer,
    BSTSearchPlayground,
    SkewedVsBalanced
} from '../components/TreeVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle, AlertTriangle, GitBranch, Layers, ArrowRight } from 'lucide-react';

const MODULE_NAME = "Module 7: Trees";

export const module7Data: ContentSection[] = [
    {
        id: '701',
        module: MODULE_NAME,
        title: 'Introduction to Trees (The Family Tree Analogy)',
        shortTitle: '1. Intro & Definition',
        type: SectionType.INTRO,
        slug: 'intro-to-trees',
        definition: "A Tree is a non-linear, hierarchical data structure consisting of nodes connected by edges. Unlike arrays or linked lists which are linear sequences, a tree branches out like a family tree or organizational chart.",
        why: "Trees are fundamental to computer science. They power file systems (folders within folders), HTML DOM structures (nested HTML elements), database indexing (B-trees), expression parsing (syntax trees), and decision-making algorithms (decision trees). Any time you need to represent hierarchical relationships or enable fast searching, trees are the answer.",
        example: "Imagine your computer's file system. You have a root folder (C:), inside it you have folders like 'Documents' and 'Pictures'. Inside 'Documents' you have 'Projects' and 'Reports'. This nested, branching structure is exactly a tree. You can't represent this efficiently with a simple array or linked list.",
        story: `Let's build this from the ground up.

**The Family Tree Analogy**
Picture a family tree. At the top, you have a grandparent (the Root). Below them, you have their children (nodes). Each child can have their own children (more nodes), creating branches. Unlike a line of people (array/linked list), this structure branches out in multiple directions.

**Why "Tree"?**
A real tree has a trunk (Root), branches (edges), and leaves (leaf nodes). A computer science tree is inverted — the root is at the top, and branches grow downward. But the branching, hierarchical nature is the same.

**Core Characteristics**
1. **Non-Linear:** Unlike arrays where you go from index 0 to n sequentially, trees allow multiple paths. You can go from Root → Left Child → Left Grandchild, or Root → Right Child → Right Grandchild.
2. **Hierarchical:** There's a clear parent-child relationship. Each node (except Root) has exactly one parent, but can have multiple children.
3. **No Cycles:** Unlike graphs, trees don't have cycles. You can't go from Node A → Node B → Node C → back to Node A. This makes trees simpler and enables efficient algorithms.

**Essential Components**
- **Node:** A single element containing data and references to its children.
- **Edge:** The connection between a parent and child node.
- **Root:** The topmost node with no parent.
- **Leaf:** A node with no children (the endpoints of branches).
- **Subtree:** Any node and all its descendants form a subtree.

**Tree vs Linear Structures**
Arrays and Linked Lists are like a single-file line: you process elements one after another. Trees are like a company org chart: you can explore different departments (branches) independently, and the structure reflects real-world hierarchies.`,
        revisionHook: "Tree = Non-linear, Hierarchical. Root at top, branches downward. One parent per node (except Root). Used for file systems, DOM, searching.",
        belAngle: {
            questionStyle: "What makes a tree different from arrays and linked lists?",
            answer: "Trees are non-linear and hierarchical. Unlike arrays/linked lists which are linear sequences, trees branch out with parent-child relationships, allowing multiple paths from root to leaves. This makes them perfect for representing hierarchical data like file systems or HTML DOM.",
            confusion: "Don't confuse trees with graphs. Trees are a special type of graph with no cycles and exactly one path between any two nodes. Also, don't think trees are just for searching — they're fundamental for representing any hierarchical structure."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-base sm:text-lg md:text-xl">
                    Unlike Arrays or Linked Lists which are lines, a Tree is <Highlight>Non-Linear</Highlight> and Hierarchical.
                </p>

                <SketchCard title="Family Tree Analogy">
                    <TreeHierarchy />
                </SketchCard>

                <div className="bg-yellow-50 p-2.5 sm:p-4 rounded border-l-4 border-yellow-400 shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Core Principle: Hierarchy</h3>
                    <p className="text-xs sm:text-sm md:text-base">One parent, multiple children. Branches grow downward from the Root.</p>
                </div>

                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Core Concepts</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-blue-600 mb-1 text-xs sm:text-sm">Non-Linear</h4>
                            <p className="text-[10px] sm:text-xs">Multiple paths, not a single sequence. Branches in different directions.</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-green-600 mb-1 text-xs sm:text-sm">Hierarchical</h4>
                            <p className="text-[10px] sm:text-xs">Parent-child relationships. Root at top, leaves at bottom.</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-purple-600 mb-1 text-xs sm:text-sm">Nodes & Edges</h4>
                            <p className="text-[10px] sm:text-xs">Nodes store data. Edges connect parent to child.</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-red-600 mb-1 text-xs sm:text-sm">No Cycles</h4>
                            <p className="text-[10px] sm:text-xs">Can't loop back. One path between any two nodes.</p>
                        </div>
                    </div>
                </div>

                <SketchCard title="Real-World Uses">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-blue-600">📁 File Systems</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Folders within folders. Directory structure.</p>
                        </div>
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-green-600">🌐 HTML DOM</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Nested HTML elements. Parent-child tags.</p>
                        </div>
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-purple-600">🔍 Database Indexing</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">B-trees for fast lookups. Search optimization.</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 701, question: "Tree is which type of data structure?", options: ["Linear", "Non-linear", "Circular"], correctIndex: 1, explanation: "It represents hierarchy, not a sequence." },
            { id: 702, question: "The top node in a tree is called?", options: ["Head", "Top", "Root"], correctIndex: 2, explanation: "Like a real tree (but inverted)." },
            { id: 719, question: "Number of edges in a tree with N nodes?", options: ["N", "N-1", "N+1"], correctIndex: 1, explanation: "Every node except Root has 1 incoming edge." }
        ]
    },
    {
        id: '702',
        module: MODULE_NAME,
        title: 'Basic Tree Terminology',
        shortTitle: '2. Terms',
        type: SectionType.CONCEPT,
        slug: 'tree-terminology',
        definition: "Tree terminology provides precise language to describe relationships and properties of nodes in a tree. Key terms include Root, Leaf, Parent, Child, Sibling, Height, Depth, Level, and Degree.",
        why: "Understanding tree terminology is essential for communicating about tree algorithms, analyzing complexity, and implementing tree operations. Without precise terminology, you can't discuss tree properties like 'the height of the left subtree' or 'nodes at depth 3'.",
        example: "Think of a company org chart. The CEO is the Root. Managers reporting to the CEO are at Level 1. Employees reporting to managers are at Level 2. An employee with no direct reports is a Leaf. Two employees reporting to the same manager are Siblings. The number of levels from CEO to the deepest employee is the Height.",
        story: `**The Language of Trees**

**Essential Terms**

**Root:** The topmost node with no parent. Every tree has exactly one root. Like the CEO of a company or the main folder in a directory.

**Node:** Any element in the tree that contains data. Can be Root, internal node, or Leaf.

**Parent:** A node that has children. The node directly above another node in the hierarchy.

**Child:** A node directly below a parent. A node can have zero, one, or multiple children.

**Sibling:** Nodes that share the same parent. Like brothers and sisters in a family tree.

**Leaf (External Node):** A node with no children. The endpoints of branches. In a file system, files are leaves; folders are internal nodes.

**Internal Node:** A node that has at least one child. Not a leaf.

**Edge:** The connection between a parent and child node. Represents the relationship.

**Path:** A sequence of nodes connected by edges. From Root to any node, there's exactly one path.

**Ancestor:** Any node on the path from Root to a given node (including the node itself).

**Descendant:** Any node in the subtree rooted at a given node (including the node itself).

**Height of a Node:** The longest path from that node to a leaf. Height of a leaf is 0.

**Height of a Tree:** The height of the Root node. The longest path from Root to any leaf.

**Depth of a Node:** The number of edges from Root to that node. Depth of Root is 0.

**Level:** All nodes at the same depth. Root is at Level 0, its children at Level 1, etc.

**Degree of a Node:** The number of children that node has.

**Degree of a Tree:** The maximum degree of any node in the tree.

**Subtree:** Any node and all its descendants form a subtree. Every node is the root of its own subtree.

**Why Height vs Depth?**
- **Height:** Measured downward from a node (how deep can you go?)
- **Depth:** Measured upward from Root (how far from the top?)
- For the Root: Height = Height of Tree, Depth = 0
- For a Leaf: Height = 0, Depth = Height of Tree`,
        revisionHook: "Root=top, Leaf=no children, Height=downward (longest path), Depth=upward (from Root), Siblings=same parent.",
        belAngle: {
            questionStyle: "What is the difference between height and depth of a node?",
            answer: "Height is measured downward from a node (the longest path from that node to a leaf). Depth is measured upward from the Root (the number of edges from Root to that node). For the Root, height equals the tree height and depth is 0. For a leaf, height is 0 and depth equals the tree height.",
            confusion: "Don't confuse height with depth. Height goes DOWN (from node to deepest leaf). Depth goes UP (from Root to node). Also, remember: Height of Root = Height of Tree, but Depth of Root = 0."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg">Click the buttons to identify parts of the tree!</p>
                <TreeTerminology />
                
                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Key Measurements</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                        <div className="bg-white p-2 sm:p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-blue-600 mb-1 text-xs sm:text-sm">Height</h4>
                            <p className="text-[10px] sm:text-xs">Longest path from node to leaf. Measured downward.</p>
                            <p className="text-[10px] sm:text-xs mt-1 text-gray-600">Height of Root = Height of Tree</p>
                        </div>
                        <div className="bg-white p-2 sm:p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-green-600 mb-1 text-xs sm:text-sm">Depth</h4>
                            <p className="text-[10px] sm:text-xs">Distance from Root to node. Measured upward.</p>
                            <p className="text-[10px] sm:text-xs mt-1 text-gray-600">Depth of Root = 0</p>
                        </div>
                        <div className="bg-white p-2 sm:p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-purple-600 mb-1 text-xs sm:text-sm">Level</h4>
                            <p className="text-[10px] sm:text-xs">All nodes at same depth. Root is Level 0.</p>
                        </div>
                        <div className="bg-white p-2 sm:p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-red-600 mb-1 text-xs sm:text-sm">Degree</h4>
                            <p className="text-[10px] sm:text-xs">Number of children a node has.</p>
                        </div>
                    </div>
                </div>

                <SketchCard title="Terminology Quick Reference">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-blue-50 rounded">
                            <strong>Root:</strong> Top node, no parent
                        </div>
                        <div className="p-2 border border-black bg-green-50 rounded">
                            <strong>Leaf:</strong> No children
                        </div>
                        <div className="p-2 border border-black bg-yellow-50 rounded">
                            <strong>Parent:</strong> Has children
                        </div>
                        <div className="p-2 border border-black bg-purple-50 rounded">
                            <strong>Child:</strong> Below parent
                        </div>
                        <div className="p-2 border border-black bg-red-50 rounded">
                            <strong>Sibling:</strong> Same parent
                        </div>
                        <div className="p-2 border border-black bg-teal-50 rounded">
                            <strong>Subtree:</strong> Node + descendants
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 703, question: "A node with no children is called?", options: ["Root", "Leaf", "Sibling"], correctIndex: 1, explanation: "It's the end of a branch." },
            { id: 704, question: "Nodes with same parent are?", options: ["Cousins", "Siblings", "Neighbors"], correctIndex: 1, explanation: "Just like brothers and sisters." }
        ]
    },
    {
        id: '703',
        module: MODULE_NAME,
        title: 'Binary Tree (The Two-Choice Constraint)',
        shortTitle: '3. Binary Tree',
        type: SectionType.CONCEPT,
        slug: 'binary-tree',
        definition: "A Binary Tree is a tree where each node can have at most 2 children, typically called Left Child and Right Child. This constraint simplifies algorithms and enables efficient implementations.",
        why: "Binary trees are the foundation of many advanced data structures. Binary Search Trees (BSTs) enable O(log n) searching. Heaps enable efficient priority queues. Expression trees parse mathematical expressions. The 'at most 2 children' constraint makes algorithms simpler and more efficient than general trees.",
        example: "Think of a decision tree: 'Is it raining?' If YES, go left (bring umbrella). If NO, go right (no umbrella needed). Each question has at most 2 answers, creating a binary tree. This is exactly how binary trees work — each node branches into at most 2 paths.",
        story: `**The Two-Choice Rule**

**What Makes It Binary?**
A binary tree enforces a simple but powerful constraint: every node can have **at most 2 children**. Not exactly 2, not unlimited — at most 2.

This means:
- A node can have 0 children (Leaf)
- A node can have 1 child (Left only, or Right only)
- A node can have 2 children (Both Left and Right)
- A node CANNOT have 3 or more children

**Why "Left" and "Right"?**
The children are named Left and Right to establish an order. This ordering is crucial:
- In a Binary Search Tree, Left < Root < Right
- In traversals, we process Left before Right
- The order matters for algorithms

**The Structure**
Each node contains:
- **Data:** The value stored in the node
- **Left pointer:** Reference to left child (or NULL if no left child)
- **Right pointer:** Reference to right child (or NULL if no right child)

**Why Binary Trees Matter**
1. **Simplicity:** Algorithms are easier with at most 2 choices per node
2. **Efficiency:** Many operations become O(log n) instead of O(n)
3. **Foundation:** BSTs, Heaps, and Expression Trees all build on binary trees
4. **Memory:** Each node needs exactly 2 pointers (or NULL), predictable memory usage

**Binary Tree vs General Tree**
- **General Tree:** Nodes can have any number of children (0, 1, 2, 3, ...)
- **Binary Tree:** Nodes can have at most 2 children (0, 1, or 2)
- Binary trees are simpler but less flexible. For many problems, 2 choices are enough.

**Special Cases**
- **Full Binary Tree:** Every node has 0 or 2 children (no node has exactly 1 child)
- **Complete Binary Tree:** All levels are fully filled except possibly the last, and last level is filled left to right
- **Perfect Binary Tree:** All internal nodes have 2 children, and all leaves are at the same level`,
        revisionHook: "Binary Tree = at most 2 children per node. Left and Right children. Foundation for BSTs and Heaps.",
        belAngle: {
            questionStyle: "What is the key constraint of a binary tree?",
            answer: "A binary tree requires that each node can have at most 2 children (0, 1, or 2 children). The children are typically named Left and Right. This constraint distinguishes binary trees from general trees where nodes can have any number of children.",
            confusion: "Don't think binary means 'exactly 2 children'. It means 'at most 2 children'. A node can have 0, 1, or 2 children. Also, don't confuse binary trees with binary search trees — all BSTs are binary trees, but not all binary trees are BSTs."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <div className="flex flex-col items-center">
                    <div className="text-4xl sm:text-6xl mb-2 font-hand">≤ 2</div>
                    <p className="text-base sm:text-lg md:text-xl text-center">Every node can have <Highlight>at most 2 children</Highlight>.</p>
                </div>

                <SketchCard title="The Two Children">
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                        <div className="p-2.5 sm:p-4 border-2 border-black bg-blue-50 text-center rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <span className="font-bold block mb-2 text-sm sm:text-base">Left Child</span>
                            <ArrowRight className="inline rotate-135 transform w-6 h-6 sm:w-8 sm:h-8" />
                            <p className="text-[10px] sm:text-xs mt-2">Typically smaller or processed first</p>
                        </div>
                        <div className="p-2.5 sm:p-4 border-2 border-black bg-green-50 text-center rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <span className="font-bold block mb-2 text-sm sm:text-base">Right Child</span>
                            <ArrowRight className="inline rotate-45 transform w-6 h-6 sm:w-8 sm:h-8" />
                            <p className="text-[10px] sm:text-xs mt-2">Typically larger or processed second</p>
                        </div>
                    </div>
                </SketchCard>

                <div className="bg-yellow-50 p-2.5 sm:p-4 rounded border-l-4 border-yellow-400 shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Key Constraint</h3>
                    <p className="text-xs sm:text-sm md:text-base">Each node can have <strong>0, 1, or 2 children</strong> — never more than 2.</p>
                </div>

                <CodeSnippet
                    title="Binary Tree Node Structure"
                    code={`
struct Node {
    int data;
    struct Node* left;   // Left child (or NULL)
    struct Node* right;  // Right child (or NULL)
};`}
                />

                <SketchCard title="Why Binary Trees?">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-green-600">✓ Simpler Algorithms</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">At most 2 choices per node makes code easier</p>
                        </div>
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-blue-600">✓ Foundation for BSTs</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Binary Search Trees enable O(log n) search</p>
                        </div>
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-purple-600">✓ Efficient Memory</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Exactly 2 pointers per node, predictable</p>
                        </div>
                        <div className="p-2 border border-black bg-white rounded">
                            <strong className="text-red-600">✓ Used in Heaps</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Priority queues and sorting algorithms</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 705, question: "Maximum children in a binary tree node?", options: ["1", "2", "Unlimited"], correctIndex: 1, explanation: "Binary means two." },
            { id: 706, question: "Is a binary tree ordered?", options: ["Yes", "No"], correctIndex: 0, explanation: "Left and Right children are distinct." }
        ]
    },
    {
        id: '704',
        module: MODULE_NAME,
        title: 'Types of Binary Trees',
        shortTitle: '4. Types',
        type: SectionType.VISUALIZATION,
        slug: 'types-of-binary-trees',
        definition: "Binary trees come in different shapes: Full (every node has 0 or 2 children), Complete (all levels filled except last, filled left-to-right), Perfect (all internal nodes have 2 children, all leaves at same level), and Skewed (degenerates into a linked list). The shape determines performance.",
        why: "Understanding tree types is crucial for analyzing complexity. A Perfect tree has O(log n) height, enabling fast operations. A Skewed tree has O(n) height, degrading to linear performance. Complete trees can be efficiently stored in arrays (heaps).",
        example: "Full Binary Tree: Like a decision tree where every question leads to exactly 2 answers (or stops). Complete Binary Tree: Like a company org chart where every level is fully staffed except the bottom row, filled left-to-right. Perfect Binary Tree: Like a tournament bracket where every round has exactly half the players. Skewed Tree: Like a single-file line where everyone reports to one person above them.",
        story: `**Why Shape Matters**

**Full Binary Tree**
A binary tree where every node has either 0 or 2 children. No node has exactly 1 child.
- **Property:** If there are n nodes, there are (n+1)/2 leaves
- **Use Case:** Expression trees (operators have 2 operands, operands are leaves)
- **Example:** Mathematical expression: (a + b) * (c - d)

**Complete Binary Tree**
A binary tree where all levels are completely filled except possibly the last level, and the last level is filled from left to right.
- **Property:** Can be efficiently stored in an array (no gaps)
- **Use Case:** Heaps (priority queues)
- **Array Storage:** For node at index i: Left child at 2i+1, Right child at 2i+2, Parent at (i-1)/2
- **Example:** Heap data structure

**Perfect Binary Tree**
A binary tree where all internal nodes have exactly 2 children, and all leaves are at the same level (same depth).
- **Property:** If height is h, number of nodes = 2^(h+1) - 1
- **Property:** Number of leaves = 2^h
- **Use Case:** Ideal case for BST (best performance)
- **Example:** A perfectly balanced BST

**Skewed Binary Tree**
A binary tree where every node has only one child (either all left children or all right children).
- **Property:** Degenerates into a linked list
- **Performance:** O(n) height, O(n) operations (worst case)
- **Example:** BST with elements inserted in sorted order

**Balanced vs Unbalanced**
- **Balanced:** Height is O(log n). Operations are efficient.
- **Unbalanced/Skewed:** Height is O(n). Operations degrade to O(n).

**Why This Matters**
The shape of a binary tree directly affects:
- **Search Time:** Balanced = O(log n), Skewed = O(n)
- **Memory:** Complete trees can use arrays (space-efficient)
- **Algorithms:** Many algorithms assume balanced trees for efficiency`,
        revisionHook: "Full=0 or 2 children, Complete=array-storable, Perfect=all leaves same level, Skewed=linked list. Shape affects performance.",
        belAngle: {
            questionStyle: "What is the difference between a Full Binary Tree and a Complete Binary Tree?",
            answer: "A Full Binary Tree requires every node to have either 0 or 2 children (no node has exactly 1 child). A Complete Binary Tree requires all levels to be filled except possibly the last level, which must be filled left-to-right. A Complete tree can be efficiently stored in an array, while a Full tree may have gaps.",
            confusion: "Don't confuse Full with Complete. Full = 0 or 2 children per node. Complete = can be stored in array (filled left-to-right). A tree can be Full but not Complete, Complete but not Full, both, or neither. Also, Perfect trees are both Full and Complete."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg">Shapes matter for complexity!</p>
                <TreeTypes />
                
                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Tree Types Explained</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                        <div className="p-2 sm:p-3 border-2 border-black bg-blue-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Full Binary Tree</h4>
                            <p className="text-xs sm:text-sm mb-2">Every node has 0 or 2 children</p>
                            <p className="text-[10px] sm:text-xs text-gray-600">Use: Expression trees</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-green-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Complete Binary Tree</h4>
                            <p className="text-xs sm:text-sm mb-2">Filled left-to-right, array-storable</p>
                            <p className="text-[10px] sm:text-xs text-gray-600">Use: Heaps</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-purple-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Perfect Binary Tree</h4>
                            <p className="text-xs sm:text-sm mb-2">All leaves at same level</p>
                            <p className="text-[10px] sm:text-xs text-gray-600">Use: Ideal BST</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-red-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Skewed Tree</h4>
                            <p className="text-xs sm:text-sm mb-2">Degenerates to linked list</p>
                            <p className="text-[10px] sm:text-xs text-gray-600">Worst case: O(n)</p>
                        </div>
                    </div>
                </div>

                <div className="bg-yellow-50 p-2.5 sm:p-4 border-l-4 border-yellow-400 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">BEL Tip</h3>
                    <p className="text-xs sm:text-sm md:text-base">A <strong>"Complete"</strong> tree is efficiently stored in an array (Heap). For node at index i: Left child = 2i+1, Right child = 2i+2, Parent = (i-1)/2.</p>
                </div>

                <SketchCard title="Performance Impact">
                    <div className="grid grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-green-50 rounded text-center">
                            <strong className="text-green-700">Balanced</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Height: O(log n)</p>
                            <p className="text-[10px] sm:text-xs">Search: O(log n)</p>
                        </div>
                        <div className="p-2 border border-black bg-red-50 rounded text-center">
                            <strong className="text-red-700">Skewed</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Height: O(n)</p>
                            <p className="text-[10px] sm:text-xs">Search: O(n)</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 707, question: "A tree where all internal nodes have 2 children is?", options: ["Full", "Complete", "Perfect"], correctIndex: 0, explanation: "0 or 2 children rule." },
            { id: 708, question: "A Perfect Binary Tree of height h has how many nodes?", options: ["2^h", "2^(h+1) - 1", "h^2"], correctIndex: 1, explanation: "It's the maximum possible nodes." }
        ]
    },
    {
        id: '705',
        module: MODULE_NAME,
        title: 'Binary Tree Traversals',
        shortTitle: '5. Traversals',
        type: SectionType.VISUALIZATION,
        slug: 'tree-traversals',
        definition: "Tree traversal is the process of visiting every node in a tree exactly once. Unlike arrays where you visit elements sequentially, trees offer multiple traversal orders: Preorder (Root-Left-Right), Inorder (Left-Root-Right), and Postorder (Left-Right-Root).",
        why: "Traversals are fundamental to tree operations. You need traversals to print tree contents, copy trees, delete trees, evaluate expressions, serialize data, and search for elements. Different traversal orders serve different purposes — Inorder gives sorted order for BSTs, Postorder is used for deletion, Preorder for copying.",
        example: "Preorder: Like reading a book — you read the chapter title (Root) first, then the left section, then the right section. Inorder: Like reading a math expression — you read left operand, then operator (Root), then right operand. Postorder: Like cleaning up — you clean left room, then right room, then the main room (Root) last.",
        story: `**Walking Through a Tree**

**Why Multiple Ways?**
Unlike arrays where you go from index 0 to n-1 sequentially, trees branch. You can visit nodes in different orders, each serving different purposes.

**The Three Standard Traversals**

**1. Preorder (Root-Left-Right)**
Visit order: Root → Left subtree → Right subtree
- Process the node BEFORE visiting children
- Use case: Copying a tree, printing directory structure, prefix expressions
- Memory aid: "PRE" = Process Root Early

**2. Inorder (Left-Root-Right)**
Visit order: Left subtree → Root → Right subtree
- Process the node BETWEEN visiting left and right children
- Use case: BST gives sorted order, infix expressions
- Memory aid: "IN" = In the middle

**3. Postorder (Left-Right-Root)**
Visit order: Left subtree → Right subtree → Root
- Process the node AFTER visiting both children
- Use case: Deleting a tree, evaluating expressions, postfix expressions
- Memory aid: "POST" = Process Root Last

**How to Remember**
Think of when you visit the Root:
- **PRE**order: Root FIRST (before children)
- **IN**order: Root IN THE MIDDLE (between children)
- **POST**order: Root LAST (after children)

**Recursive Implementation**
All three traversals follow the same pattern:
1. If tree is empty (NULL), return
2. Recursively traverse left subtree
3. Recursively traverse right subtree
4. Process current node

The only difference is WHEN you process the current node:
- Preorder: Process before recursing
- Inorder: Process between left and right recursion
- Postorder: Process after recursing

**Time Complexity**
All traversals visit every node exactly once: **O(n)** where n is the number of nodes.

**Space Complexity**
Depends on tree height: **O(h)** where h is height. For balanced tree: O(log n). For skewed tree: O(n).

**Special Property: Inorder + BST**
Inorder traversal of a Binary Search Tree always gives elements in sorted (ascending) order. This is because Left < Root < Right property ensures smaller elements come before larger ones.`,
        revisionHook: "Preorder=Root first, Inorder=Root middle, Postorder=Root last. Inorder(BST)=sorted. All are O(n) time.",
        belAngle: {
            questionStyle: "What is the order of node visitation in an Inorder traversal?",
            answer: "Inorder traversal visits nodes in Left-Root-Right order. For each node, you first recursively visit the left subtree, then process the current node, then recursively visit the right subtree. For a BST, this gives elements in sorted order.",
            confusion: "Don't confuse traversal order with insertion order. Traversal order is about how you visit nodes, not when they were inserted. Also, remember: Inorder traversal of a BST gives sorted order, but Inorder traversal of a regular binary tree does not necessarily give sorted order."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg">Unlike arrays (0 to n), trees have multiple ways to walk through them.</p>
                <TraversalVisualizer />
                
                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">The Three Traversals</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4">
                        <div className="p-2 sm:p-3 border-2 border-black bg-blue-100 rounded shadow-sm text-center">
                            <h4 className="font-bold text-sm sm:text-base mb-2">PREORDER</h4>
                            <p className="text-xs sm:text-sm font-bold mb-1">Root First</p>
                            <p className="text-[10px] sm:text-xs">Root → Left → Right</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Use: Copying trees</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-green-100 rounded shadow-sm text-center">
                            <h4 className="font-bold text-sm sm:text-base mb-2">INORDER</h4>
                            <p className="text-xs sm:text-sm font-bold mb-1">Root Middle</p>
                            <p className="text-[10px] sm:text-xs">Left → Root → Right</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Use: BST = Sorted</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-purple-100 rounded shadow-sm text-center">
                            <h4 className="font-bold text-sm sm:text-base mb-2">POSTORDER</h4>
                            <p className="text-xs sm:text-sm font-bold mb-1">Root Last</p>
                            <p className="text-[10px] sm:text-xs">Left → Right → Root</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Use: Deleting trees</p>
                        </div>
                    </div>
                </div>

                <CodeSnippet
                    title="Recursive Traversal (Preorder)"
                    code={`
void preorder(struct Node* root) {
    if (root == NULL) return;
    
    printf("%d ", root->data);  // Process Root FIRST
    preorder(root->left);       // Then Left
    preorder(root->right);      // Then Right
}`}
                />

                <div className="bg-green-50 p-2.5 sm:p-4 border-l-4 border-green-500 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Magic Property</h3>
                    <p className="text-xs sm:text-sm md:text-base"><strong>Inorder traversal of a BST</strong> always gives elements in <strong>sorted (ascending) order</strong>!</p>
                </div>

                <SketchCard title="Memory Aid">
                    <div className="text-xs sm:text-sm space-y-2">
                        <p><strong>PRE</strong>order = Process Root <strong>Early</strong> (before children)</p>
                        <p><strong>IN</strong>order = Process Root <strong>In</strong> the middle (between children)</p>
                        <p><strong>POST</strong>order = Process Root <strong>Last</strong> (after children)</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 709, question: "Inorder traversal sequence?", options: ["Root-L-R", "L-Root-R", "L-R-Root"], correctIndex: 1, explanation: "Left, then Root, then Right." },
            { id: 710, question: "Which traversal is used to delete a tree?", options: ["Preorder", "Inorder", "Postorder"], correctIndex: 2, explanation: "Delete children first, then parent (Postorder)." }
        ]
    },
    {
        id: '706',
        module: MODULE_NAME,
        title: 'Binary Search Tree (BST)',
        shortTitle: '6. BST',
        type: SectionType.CONCEPT,
        slug: 'binary-search-tree',
        definition: "A Binary Search Tree (BST) is a binary tree where for every node, all values in the left subtree are less than the node's value, and all values in the right subtree are greater than the node's value. This ordering property enables efficient searching.",
        why: "BSTs enable O(log n) average-case searching, insertion, and deletion — much faster than O(n) linear search in arrays or linked lists. They're used in database indexing, symbol tables, priority queues, and anywhere you need fast lookups on dynamic data.",
        example: "Think of a phone book organized as a BST. Names starting with A-M go left, N-Z go right. Within A-M, A-G go left, H-M go right. This binary division continues, allowing you to find any name in O(log n) steps instead of scanning all pages.",
        story: `**The Ordering Property**

**What Makes It a BST?**
A Binary Search Tree is a binary tree with a special ordering property:
- **Left Subtree:** All values are LESS than the root
- **Right Subtree:** All values are GREATER than the root
- This property holds recursively for every node

**The Golden Rule**
For any node with value X:
- All nodes in left subtree have values < X
- All nodes in right subtree have values > X
- This creates a "sorted" structure

**Why It Works**
The ordering property enables binary search:
1. Compare target with root
2. If target < root, search left subtree (eliminate right half)
3. If target > root, search right subtree (eliminate left half)
4. Repeat until found or reach NULL

At each step, you eliminate half the remaining nodes — that's O(log n)!

**BST vs Regular Binary Tree**
- **Regular Binary Tree:** No ordering constraint. Just "at most 2 children"
- **BST:** Has ordering constraint. Left < Root < Right
- All BSTs are binary trees, but not all binary trees are BSTs

**The Magic Property**
**Inorder traversal of a BST always gives sorted (ascending) order!**

Why? Because Inorder visits Left → Root → Right. With Left < Root < Right property, smaller values come before larger values — exactly sorted order.

**BST Operations**
- **Search:** O(log n) average, O(n) worst (if skewed)
- **Insert:** O(log n) average, O(n) worst
- **Delete:** O(log n) average, O(n) worst
- **Inorder Traversal:** O(n) — gives sorted order

**When BST Degrades**
If elements are inserted in sorted order (1, 2, 3, 4, 5...), the BST becomes a skewed tree (linked list), and operations become O(n). This is why balanced BSTs (AVL, Red-Black) exist.`,
        revisionHook: "BST = Left < Root < Right. Enables O(log n) search. Inorder(BST) = sorted. Skewed BST = O(n) worst case.",
        belAngle: {
            questionStyle: "What property distinguishes a Binary Search Tree from a regular Binary Tree?",
            answer: "A Binary Search Tree has an ordering property: for every node, all values in the left subtree are less than the node's value, and all values in the right subtree are greater than the node's value. A regular binary tree has no such ordering constraint — it only requires 'at most 2 children'.",
            confusion: "Don't confuse BST with binary tree. All BSTs are binary trees, but not all binary trees are BSTs. The key difference is the ordering property. Also, remember that Inorder traversal of a BST gives sorted order, but this only works for BSTs, not regular binary trees."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-base sm:text-lg md:text-xl">A special Binary Tree optimized for <Highlight>Searching</Highlight>.</p>
                
                <SketchCard title="The Ordering Property">
                    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-lg sm:text-2xl font-bold font-hand my-3 sm:my-6">
                        <div className="text-blue-600 text-xs sm:text-xl md:text-2xl">Left &lt; Root</div>
                        <div className="w-px h-6 sm:h-10 bg-black shrink-0"></div>
                        <div className="text-red-600 text-xs sm:text-xl md:text-2xl">Right &gt; Root</div>
                    </div>
                    <p className="text-[10px] sm:text-sm text-center text-gray-600 mt-1.5 sm:mt-2">This property holds recursively for every node</p>
                </SketchCard>

                <div className="bg-green-50 p-2.5 sm:p-4 border-l-4 border-green-500 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Magic Property</h3>
                    <p className="text-xs sm:text-sm md:text-base"><strong>Inorder Traversal of a BST</strong> gives a <span className="font-bold underline">Sorted Array</span>!</p>
                    <p className="text-[10px] sm:text-xs mt-1 text-gray-600">Left → Root → Right with Left &lt; Root &lt; Right = Sorted order</p>
                </div>

                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">BST vs Regular Binary Tree</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                        <div className="p-2 sm:p-3 border-2 border-black bg-blue-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Regular Binary Tree</h4>
                            <p className="text-xs sm:text-sm">• At most 2 children</p>
                            <p className="text-xs sm:text-sm">• No ordering constraint</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Search: O(n)</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-green-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Binary Search Tree</h4>
                            <p className="text-xs sm:text-sm">• At most 2 children</p>
                            <p className="text-xs sm:text-sm">• Left &lt; Root &lt; Right</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Search: O(log n) average</p>
                        </div>
                    </div>
                </div>

                <SketchCard title="Why BST Works">
                    <div className="text-xs sm:text-sm space-y-2">
                        <p><strong>1.</strong> Compare target with root</p>
                        <p><strong>2.</strong> If target &lt; root → search LEFT (eliminate right half)</p>
                        <p><strong>3.</strong> If target &gt; root → search RIGHT (eliminate left half)</p>
                        <p><strong>4.</strong> Repeat until found or NULL</p>
                        <p className="text-green-600 font-bold mt-2">Result: O(log n) search time!</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 711, question: "In a BST, the left child is?", options: ["Greater than Root", "Smaller than Root", "Equal to Root"], correctIndex: 1, explanation: "Standard BST property." },
            { id: 712, question: "Inorder traversal of BST gives?", options: ["Random order", "Sorted order", "Reverse sorted"], correctIndex: 1, explanation: "Ascending order." },
            { id: 720, question: "Minimum element in BST is located at?", options: ["Root", "Leftmost node", "Rightmost node"], correctIndex: 1, explanation: "Follow left children until null." }
        ]
    },
    {
        id: '707',
        module: MODULE_NAME,
        title: 'Searching in BST',
        shortTitle: '7. BST Search',
        type: SectionType.VISUALIZATION,
        slug: 'bst-search',
        definition: "BST search uses the ordering property to eliminate half the remaining nodes at each step. Starting at the root, compare the target value: if less, go left; if greater, go right; if equal, found. This achieves O(log n) average time complexity.",
        why: "BST search is dramatically faster than linear search. Instead of checking every element O(n), you eliminate half the tree at each step O(log n). For 1 million elements, linear search needs up to 1 million comparisons; BST search needs at most 20 comparisons. This is why BSTs power database indexes and symbol tables.",
        example: "Finding a word in a dictionary: You don't start at page 1. You open to the middle. If your word comes before the middle word, you search the first half. If after, you search the second half. You repeat this binary division until you find the word. This is exactly how BST search works — divide and conquer.",
        story: `**The Binary Search Algorithm**

**How It Works**
1. Start at the root
2. Compare target value with current node
3. If target == current node → Found! Return node
4. If target < current node → Search left subtree (all values there are smaller)
5. If target > current node → Search right subtree (all values there are larger)
6. If you reach NULL → Not found, return NULL

**Why It's Fast**
At each step, you eliminate half the remaining nodes:
- Step 1: Eliminate 50% (n/2 nodes left)
- Step 2: Eliminate 50% of remaining (n/4 nodes left)
- Step 3: Eliminate 50% of remaining (n/8 nodes left)
- ...
- After log₂(n) steps: 1 node left (found or not found)

This is O(log n) — logarithmic time complexity.

**Recursive Implementation**
\`\`\`
Node* search(Node* root, int target) {
    if (root == NULL || root->data == target)
        return root;
    
    if (target < root->data)
        return search(root->left, target);  // Search left
    else
        return search(root->right, target); // Search right
}
\`\`\`

**Iterative Implementation**
\`\`\`
Node* search(Node* root, int target) {
    while (root != NULL && root->data != target) {
        if (target < root->data)
            root = root->left;
        else
            root = root->right;
    }
    return root;
}
\`\`\`

**Time Complexity**
- **Average Case:** O(log n) — tree is balanced
- **Best Case:** O(1) — target is at root
- **Worst Case:** O(n) — tree is skewed (degenerates to linked list)

**Space Complexity**
- **Recursive:** O(h) where h is height (recursion stack)
- **Iterative:** O(1) — constant space

**Comparison with Linear Search**
For n = 1,000,000 elements:
- **Linear Search:** Up to 1,000,000 comparisons
- **BST Search:** Up to 20 comparisons (log₂(1,000,000) ≈ 20)

That's 50,000x faster in worst case!`,
        revisionHook: "BST search: compare with root, go left if smaller, right if larger. O(log n) average, O(n) worst if skewed.",
        belAngle: {
            questionStyle: "What is the time complexity of searching in a Binary Search Tree, and why?",
            answer: "Average case is O(log n) because at each step, you eliminate half the remaining nodes by comparing with the root and going left or right. Worst case is O(n) if the tree is skewed (degenerates to a linked list). The logarithmic complexity comes from the binary division at each level.",
            confusion: "Don't assume BST search is always O(log n). It's O(log n) only when the tree is balanced. If elements are inserted in sorted order, the tree becomes skewed and search degrades to O(n). Also, remember that BST search is faster than linear search O(n), but slower than hash table lookup O(1)."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg">We don't need to check every node. We can eliminate half the tree at every step!</p>
                <SketchCard title="Interactive Search">
                    <BSTSearchPlayground />
                </SketchCard>

                <div className="bg-blue-50 p-2.5 sm:p-4 border-l-4 border-blue-500 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">The Algorithm</h3>
                    <div className="text-xs sm:text-sm space-y-1 mt-2">
                        <p><strong>1.</strong> Compare target with root</p>
                        <p><strong>2.</strong> If target &lt; root → search LEFT</p>
                        <p><strong>3.</strong> If target &gt; root → search RIGHT</p>
                        <p><strong>4.</strong> If target == root → FOUND!</p>
                        <p><strong>5.</strong> If reach NULL → NOT FOUND</p>
                    </div>
                </div>

                <SketchCard title="Why It's Fast">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-red-50 rounded">
                            <strong className="text-red-700">Linear Search</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Check every element</p>
                            <p className="text-[10px] sm:text-xs font-bold">O(n) time</p>
                        </div>
                        <div className="p-2 border border-black bg-green-50 rounded">
                            <strong className="text-green-700">BST Search</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">Eliminate half at each step</p>
                            <p className="text-[10px] sm:text-xs font-bold">O(log n) average</p>
                        </div>
                    </div>
                    <p className="text-[10px] sm:text-xs mt-3 text-center text-gray-600">For 1M elements: Linear = 1M comparisons, BST = ~20 comparisons!</p>
                </SketchCard>

                <CodeSnippet
                    title="BST Search (Recursive)"
                    code={`
Node* search(Node* root, int target) {
    if (root == NULL || root->data == target)
        return root;
    
    if (target < root->data)
        return search(root->left, target);  // Go left
    else
        return search(root->right, target); // Go right
}`}
                />
            </div>
        ),
        mcqs: [
            { id: 713, question: "Average search time in BST?", options: ["O(n)", "O(log n)", "O(1)"], correctIndex: 1, explanation: "Similar to Binary Search." },
            { id: 714, question: "Worst case search in BST?", options: ["O(log n)", "O(n)", "O(1)"], correctIndex: 1, explanation: "If the tree becomes a line (skewed)." }
        ]
    },
    {
        id: '708',
        module: MODULE_NAME,
        title: 'Time Complexity Analysis',
        shortTitle: '8. Time Complexity',
        type: SectionType.CONCEPT,
        slug: 'tree-time-complexity',
        definition: "Tree operation complexity depends on tree height. Balanced trees have height O(log n), giving O(log n) operations. Skewed trees have height O(n), degrading to O(n) operations. Traversal always visits all nodes, so it's O(n) regardless of shape.",
        why: "Understanding complexity helps you choose the right data structure and predict performance. A balanced BST gives O(log n) search — excellent for large datasets. A skewed BST gives O(n) search — no better than a linked list. This is why balanced BSTs (AVL, Red-Black) exist.",
        example: "Searching in a phone book: If names are randomly distributed (balanced BST), you find any name in ~20 steps (log₂ of 1 million). If names are in alphabetical order and inserted sequentially (skewed BST), you might need to check all 1 million names (worst case).",
        story: `**Why Height Matters**

**The Key Insight**
Tree operations depend on **height**, not number of nodes:
- **Height = O(log n)** → Operations are O(log n) ✅
- **Height = O(n)** → Operations are O(n) ❌

**Balanced Tree (Best Case)**
- Height = log₂(n)
- Search: Follow path from root to leaf = O(log n)
- Insert: Find insertion point = O(log n)
- Delete: Find node + restructure = O(log n)

**Skewed Tree (Worst Case)**
- Height = n (degenerates to linked list)
- Search: Must traverse entire path = O(n)
- Insert: Must traverse to end = O(n)
- Delete: Must traverse to find = O(n)

**Why Traversal is Always O(n)**
Traversal visits every node exactly once, regardless of tree shape:
- Balanced tree: n nodes → O(n)
- Skewed tree: n nodes → O(n)
- Shape doesn't matter — you must visit all nodes

**Average vs Worst Case**
- **Average Case:** Assumes random insertions → tree tends to be balanced → O(log n)
- **Worst Case:** Elements inserted in sorted order → tree becomes skewed → O(n)

**Real-World Impact**
For n = 1,000,000:
- **Balanced BST:** Search in ~20 steps
- **Skewed BST:** Search in up to 1,000,000 steps
- **Difference:** 50,000x slower!

This is why self-balancing BSTs (AVL trees, Red-Black trees) automatically maintain balance, guaranteeing O(log n) operations even with worst-case insertions.`,
        revisionHook: "Balanced tree: height = log n, operations = O(log n). Skewed tree: height = n, operations = O(n). Traversal always O(n).",
        belAngle: {
            questionStyle: "Why does a skewed Binary Search Tree have O(n) search time complexity?",
            answer: "A skewed BST degenerates into a linked list with height = n. When searching, you must traverse from root to leaf, following a path of length n. Since you can't eliminate half the tree at each step (there's only one path), you must check up to n nodes, giving O(n) worst-case complexity.",
            confusion: "Don't assume all BST operations are O(log n). They're O(log n) only when balanced. Skewed trees give O(n) performance. Also, remember that traversal is always O(n) regardless of tree shape because you must visit every node. The shape only affects operations that depend on height (search, insert, delete)."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[260px]">
                        <thead>
                            <tr className="bg-black text-white text-[10px] sm:text-sm">
                                <th className="p-1.5 sm:p-3">Operation</th>
                                <th className="p-1.5 sm:p-3">Average (Balanced)</th>
                                <th className="p-1.5 sm:p-3">Worst (Skewed)</th>
                            </tr>
                        </thead>
                        <tbody className="text-[10px] sm:text-sm">
                            <tr className="border-b border-gray-300">
                                <td className="p-1.5 sm:p-3 font-bold">Search</td>
                                <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(log n)</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-1.5 sm:p-3 font-bold">Insert</td>
                                <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(log n)</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                            </tr>
                            <tr>
                                <td className="p-1.5 sm:p-3 font-bold">Traversal</td>
                                <td className="p-1.5 sm:p-3 text-blue-600 font-bold text-xs sm:text-base">O(n)</td>
                                <td className="p-1.5 sm:p-3 text-blue-600 font-bold text-xs sm:text-base">O(n)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-yellow-50 p-2.5 sm:p-4 border-l-4 border-yellow-400 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Key Insight</h3>
                    <p className="text-xs sm:text-sm md:text-base">Complexity depends on <strong>height</strong>, not number of nodes. Balanced = O(log n), Skewed = O(n).</p>
                </div>

                <p className="text-center mt-2 text-sm sm:text-base">Why Worst Case? See below:</p>
                <SkewedVsBalanced />

                <SketchCard title="Real-World Impact">
                    <div className="text-xs sm:text-sm space-y-2">
                        <p><strong>For 1 million elements:</strong></p>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <div className="p-2 border border-black bg-green-50 rounded">
                                <strong className="text-green-700">Balanced BST</strong>
                                <p className="text-[10px] sm:text-xs mt-1">~20 comparisons</p>
                            </div>
                            <div className="p-2 border border-black bg-red-50 rounded">
                                <strong className="text-red-700">Skewed BST</strong>
                                <p className="text-[10px] sm:text-xs mt-1">Up to 1M comparisons</p>
                            </div>
                        </div>
                        <p className="text-[10px] sm:text-xs text-center text-gray-600 mt-2">50,000x difference!</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 715, question: "Skewed BST behaves like?", options: ["Array", "Linked List", "Stack"], correctIndex: 1, explanation: "Linear search time O(n)." }
        ]
    },
    {
        id: '709',
        module: MODULE_NAME,
        title: 'Space Complexity',
        shortTitle: '9. Space Complexity',
        type: SectionType.CONCEPT,
        slug: 'tree-space-complexity',
        definition: "Tree space complexity has two components: storage space O(n) for n nodes, and recursion stack space O(h) where h is tree height. For balanced trees, stack space is O(log n); for skewed trees, it's O(n).",
        why: "Understanding space complexity prevents stack overflow errors and helps optimize memory usage. Recursive tree algorithms can consume significant stack space if trees are deep. Iterative implementations can reduce space to O(1) for some operations.",
        example: "Traversing a tree recursively: Each recursive call adds a frame to the call stack. A balanced tree with 1 million nodes has height ~20, so the stack has ~20 frames. A skewed tree with 1 million nodes has height 1 million, so the stack has 1 million frames — likely causing stack overflow!",
        story: `**Two Types of Space**

**1. Storage Space: O(n)**
The tree itself stores n nodes, each with data and pointers:
- Each node: data + left pointer + right pointer
- Total: n nodes × constant space per node = O(n)
- This is the same regardless of tree shape

**2. Recursion Stack Space: O(h)**
When using recursive algorithms, the call stack stores one frame per level:
- Each recursive call adds a frame
- Maximum depth = tree height
- Space = O(height)

**Why Height Matters**
- **Balanced Tree:** Height = log n → Stack space = O(log n) ✅
- **Skewed Tree:** Height = n → Stack space = O(n) ❌

**Recursive vs Iterative**
- **Recursive Traversal:** O(h) stack space
  - Balanced: O(log n)
  - Skewed: O(n) — can cause stack overflow!
  
- **Iterative Traversal:** O(1) or O(h) depending on implementation
  - Using explicit stack: O(h) space (same as recursion)
  - Using Morris traversal: O(1) space (no stack!)

**Stack Overflow Risk**
For a skewed tree with 1 million nodes:
- Height = 1,000,000
- Recursive calls = 1,000,000 stack frames
- Typical stack limit: ~1-8 MB
- Result: Stack overflow crash!

**Mitigation Strategies**
1. Use iterative algorithms with explicit stack
2. Use Morris traversal (O(1) space)
3. Use tail recursion optimization (if supported)
4. Keep trees balanced (self-balancing BSTs)

**Total Space Complexity**
- **Storage:** O(n) — always
- **Recursion Stack:** O(h) — depends on height
- **Total:** O(n) — storage dominates`,
        revisionHook: "Space: Storage O(n), Stack O(h). Balanced: O(log n) stack. Skewed: O(n) stack (overflow risk).",
        belAngle: {
            questionStyle: "What is the space complexity of recursive tree traversal, and why does it depend on tree height?",
            answer: "Recursive tree traversal has O(h) space complexity where h is tree height. Each recursive call adds a frame to the call stack, and the maximum depth equals the tree height. For balanced trees, this is O(log n); for skewed trees, it's O(n), which can cause stack overflow.",
            confusion: "Don't confuse storage space O(n) with recursion stack space O(h). Storage is always O(n) regardless of shape. Stack space depends on height: balanced = O(log n), skewed = O(n). Also, remember that iterative implementations can reduce stack space to O(1) using techniques like Morris traversal."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-sm sm:text-base md:text-lg">Space Complexity depends on the <Highlight>Height (h)</Highlight> of the tree due to the recursion stack.</p>
                
                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Two Types of Space</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                        <div className="p-2.5 sm:p-4 border-2 border-black bg-blue-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Storage Space</h4>
                            <p className="text-xs sm:text-sm mb-2">Space for n nodes</p>
                            <p className="text-sm sm:text-base font-bold text-blue-700">O(n)</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Same for all trees</p>
                        </div>
                        <div className="p-2.5 sm:p-4 border-2 border-black bg-purple-50 rounded shadow-sm">
                            <h4 className="font-bold text-sm sm:text-base mb-2">Recursion Stack</h4>
                            <p className="text-xs sm:text-sm mb-2">Call stack depth</p>
                            <p className="text-sm sm:text-base font-bold text-purple-700">O(h)</p>
                            <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Depends on height</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                    <div className="p-2.5 sm:p-4 border-2 border-black bg-green-50 rounded shadow-sm text-center">
                        <h4 className="font-bold text-sm sm:text-base mb-2">Balanced Tree</h4>
                        <p className="text-xs sm:text-sm mb-1">Height = log n</p>
                        <p className="text-sm sm:text-base font-bold text-green-700 mb-1">Space = O(log n)</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">Safe stack usage</p>
                    </div>
                    <div className="p-2.5 sm:p-4 border-2 border-black bg-red-50 rounded shadow-sm text-center">
                        <h4 className="font-bold text-sm sm:text-base mb-2">Skewed Tree</h4>
                        <p className="text-xs sm:text-sm mb-1">Height = n</p>
                        <p className="text-sm sm:text-base font-bold text-red-700 mb-1">Space = O(n)</p>
                        <p className="text-[10px] sm:text-xs text-gray-600">Stack overflow risk!</p>
                    </div>
                </div>

                <div className="bg-yellow-50 p-2.5 sm:p-4 border-l-4 border-yellow-400 rounded shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Stack Overflow Warning</h3>
                    <p className="text-xs sm:text-sm md:text-base">Skewed trees with deep recursion can cause stack overflow. Use iterative algorithms or keep trees balanced!</p>
                </div>

                <SketchCard title="Space Comparison">
                    <div className="text-xs sm:text-sm space-y-2">
                        <p><strong>For 1 million nodes:</strong></p>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <div className="p-2 border border-black bg-green-50 rounded">
                                <strong className="text-green-700">Balanced</strong>
                                <p className="text-[10px] sm:text-xs mt-1">Stack: ~20 frames</p>
                                <p className="text-[10px] sm:text-xs">Safe ✓</p>
                            </div>
                            <div className="p-2 border border-black bg-red-50 rounded">
                                <strong className="text-red-700">Skewed</strong>
                                <p className="text-[10px] sm:text-xs mt-1">Stack: 1M frames</p>
                                <p className="text-[10px] sm:text-xs">Overflow! ✗</p>
                            </div>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 716, question: "Space complexity of tree traversal?", options: ["O(1)", "O(h)", "O(n^2)"], correctIndex: 1, explanation: "Proportional to tree height (recursion stack)." }
        ]
    },
    {
        id: '710',
        module: MODULE_NAME,
        title: 'Tree vs Array vs Linked List',
        shortTitle: '10. Comparison',
        type: SectionType.SUMMARY,
        slug: 'tree-comparison',
        definition: "Each data structure serves different purposes: Arrays excel at random access O(1) but have fixed size and slow search O(n). Linked Lists offer dynamic size but slow access O(n). Trees provide hierarchical structure with O(log n) search in balanced BSTs, making them ideal for hierarchical data and fast lookups.",
        why: "Choosing the right data structure is crucial for performance. Arrays are best for indexed access. Linked Lists are best for dynamic insertion/deletion. Trees are best for hierarchical relationships and fast searching. Understanding trade-offs helps you make optimal design decisions.",
        example: "File system: Arrays can't represent nested folders efficiently. Linked Lists can't represent parent-child relationships. Trees perfectly model folders (nodes) containing subfolders (children) with fast navigation. Database index: Arrays would need O(n) search. Linked Lists would need O(n) search. BST enables O(log n) search — essential for large databases.",
        story: `**Choosing the Right Tool**

**Array**
- **Strengths:** O(1) random access, cache-friendly (contiguous memory), simple
- **Weaknesses:** Fixed size (or expensive resizing), O(n) search (unsorted), O(n) insertion/deletion
- **Best For:** Indexed access, when size is known, sequential processing
- **Example:** Storing student grades by student ID (direct index access)

**Linked List**
- **Strengths:** Dynamic size, O(1) insertion/deletion at head, flexible
- **Weaknesses:** O(n) access (must traverse), O(n) search, extra memory for pointers
- **Best For:** Dynamic data, frequent insertions/deletions at ends, when size is unknown
- **Example:** Implementing a queue or stack, undo/redo functionality

**Binary Search Tree**
- **Strengths:** O(log n) search/insert/delete (balanced), hierarchical structure, dynamic size
- **Weaknesses:** O(n) worst case if skewed, more complex than arrays/lists, O(h) space for recursion
- **Best For:** Hierarchical data, fast searching, maintaining sorted order, database indexing
- **Example:** File systems, HTML DOM, expression trees, symbol tables

**When to Use Each**

**Use Array when:**
- You need O(1) random access by index
- Size is fixed or rarely changes
- You're processing elements sequentially
- Memory efficiency is critical

**Use Linked List when:**
- Size changes frequently
- You insert/delete at ends frequently
- Random access isn't needed
- Memory is fragmented

**Use Tree (BST) when:**
- You need fast searching O(log n)
- Data has hierarchical relationships
- You need to maintain sorted order
- You need dynamic size with fast operations

**Performance Comparison**
For n = 1,000,000 elements:
- **Array Search:** O(n) = up to 1M comparisons
- **Linked List Search:** O(n) = up to 1M comparisons
- **BST Search:** O(log n) = ~20 comparisons (balanced)

**Trade-offs Summary**
| Feature | Array | Linked List | BST |
|---------|-------|-------------|-----|
| Access | O(1) | O(n) | O(log n) |
| Search | O(n) | O(n) | O(log n) |
| Insert | O(n) | O(1) | O(log n) |
| Delete | O(n) | O(1) | O(log n) |
| Size | Fixed | Dynamic | Dynamic |
| Structure | Linear | Linear | Hierarchical |`,
        revisionHook: "Array: O(1) access, fixed size. Linked List: O(1) insert/delete, O(n) access. BST: O(log n) search, hierarchical, dynamic.",
        belAngle: {
            questionStyle: "When should you use a Binary Search Tree instead of an Array or Linked List?",
            answer: "Use a BST when you need fast searching O(log n), hierarchical data representation, maintaining sorted order, or dynamic size with efficient operations. Arrays are better for random access O(1), and Linked Lists are better for frequent insertions/deletions at ends O(1). BSTs excel when search performance matters more than random access.",
            confusion: "Don't assume BSTs are always better. Arrays are faster for indexed access O(1). Linked Lists are simpler and better for queue/stack implementations. BSTs are best when you need hierarchical structure or fast searching. Also, remember that BST performance degrades to O(n) if unbalanced, so consider self-balancing BSTs for guaranteed O(log n) performance."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4">
                    <div className="border-2 border-black p-2 sm:p-3 bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                        <strong className="block border-b border-gray-300 mb-2 text-sm sm:text-base">Array</strong>
                        <ul className="list-disc pl-4 text-xs sm:text-sm space-y-1">
                            <li>Fast Access O(1)</li>
                            <li>Fixed Size</li>
                            <li>Slow Search O(n)</li>
                            <li>Cache-friendly</li>
                        </ul>
                        <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Best for: Indexed access</p>
                    </div>
                    <div className="border-2 border-black p-2 sm:p-3 bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                        <strong className="block border-b border-gray-300 mb-2 text-sm sm:text-base">Linked List</strong>
                        <ul className="list-disc pl-4 text-xs sm:text-sm space-y-1">
                            <li>Slow Access O(n)</li>
                            <li>Dynamic Size</li>
                            <li>O(1) Insert/Delete</li>
                            <li>Linear structure</li>
                        </ul>
                        <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Best for: Dynamic data</p>
                    </div>
                    <div className="border-2 border-black p-2 sm:p-3 bg-yellow-50 rounded transform rotate-1 shadow-sm hover:-translate-y-1 transition-transform">
                        <strong className="block border-b border-black mb-2 text-sm sm:text-base">BST</strong>
                        <ul className="list-disc pl-4 text-xs sm:text-sm space-y-1">
                            <li>Fast Search O(log n)</li>
                            <li>Dynamic Size</li>
                            <li>Hierarchical</li>
                            <li>Maintains order</li>
                        </ul>
                        <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Best for: Hierarchical data</p>
                    </div>
                </div>

                <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[280px]">
                        <thead>
                            <tr className="bg-black text-white text-[10px] sm:text-sm">
                                <th className="p-1.5 sm:p-3">Operation</th>
                                <th className="p-1.5 sm:p-3">Array</th>
                                <th className="p-1.5 sm:p-3">Linked List</th>
                                <th className="p-1.5 sm:p-3">BST</th>
                            </tr>
                        </thead>
                        <tbody className="text-[10px] sm:text-sm">
                            <tr className="border-b border-gray-300">
                                <td className="p-1.5 sm:p-3 font-bold">Access</td>
                                <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(1)</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                                <td className="p-1.5 sm:p-3 text-blue-600 font-bold text-xs sm:text-base">O(log n)</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-1.5 sm:p-3 font-bold">Search</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                                <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(log n)</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-1.5 sm:p-3 font-bold">Insert</td>
                                <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                                <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(1)</td>
                                <td className="p-1.5 sm:p-3 text-blue-600 font-bold text-xs sm:text-base">O(log n)</td>
                            </tr>
                            <tr>
                                <td className="p-1.5 sm:p-3 font-bold">Structure</td>
                                <td className="p-1.5 sm:p-3">Linear</td>
                                <td className="p-1.5 sm:p-3">Linear</td>
                                <td className="p-1.5 sm:p-3">Hierarchical</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <SketchCard title="When to Use Each">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div className="p-2 border border-black bg-blue-50 rounded">
                            <strong className="text-blue-700">Use Array</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">• Random access needed</p>
                            <p className="text-[10px] sm:text-xs">• Fixed size</p>
                            <p className="text-[10px] sm:text-xs">• Sequential processing</p>
                        </div>
                        <div className="p-2 border border-black bg-green-50 rounded">
                            <strong className="text-green-700">Use Linked List</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">• Dynamic size</p>
                            <p className="text-[10px] sm:text-xs">• Frequent insert/delete</p>
                            <p className="text-[10px] sm:text-xs">• Queue/Stack implementation</p>
                        </div>
                        <div className="p-2 border border-black bg-purple-50 rounded">
                            <strong className="text-purple-700">Use BST</strong>
                            <p className="mt-1 text-[10px] sm:text-xs">• Fast searching needed</p>
                            <p className="text-[10px] sm:text-xs">• Hierarchical data</p>
                            <p className="text-[10px] sm:text-xs">• Maintain sorted order</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 717, question: "Best for hierarchical data?", options: ["Array", "Linked List", "Tree"], correctIndex: 2, explanation: "e.g., Folder structure." },
            { id: 718, question: "Best for ordered search?", options: ["Linked List", "BST"], correctIndex: 1, explanation: "Binary Search property." }
        ]
    },
    {
        id: '711',
        module: MODULE_NAME,
        title: 'Common Pitfalls & Traps',
        shortTitle: '11. Pitfalls',
        type: SectionType.SUMMARY,
        slug: 'tree-pitfalls',
        definition: "Common mistakes when working with trees include confusing binary trees with BSTs, assuming traversal is O(log n), forgetting that skewed trees degrade to O(n), and misunderstanding height vs depth. These pitfalls lead to incorrect complexity analysis and algorithm design.",
        why: "Understanding common pitfalls prevents errors in exams and interviews. Many students confuse tree types, misapply complexity analysis, or forget edge cases. Recognizing these traps helps you write correct code and give accurate answers.",
        example: "Trap: 'BST search is always O(log n)' — Wrong! If elements are inserted in sorted order, the BST becomes skewed (linked list), and search becomes O(n). Truth: BST search is O(log n) only when balanced. This is why self-balancing BSTs exist.",
        story: `**The Traps That Trip Students**

**Trap 1: All Binary Trees are BSTs**
❌ **Wrong:** "A binary tree with numbers is a BST"
✔ **Truth:** A BST requires the ordering property: Left < Root < Right for every node. A binary tree is just "at most 2 children" — no ordering required.

**Trap 2: Traversal is O(log n)**
❌ **Wrong:** "Traversing a tree takes O(log n) time"
✔ **Truth:** Traversal visits every node exactly once, so it's O(n). The height O(log n) only affects operations that depend on path length (search, insert, delete).

**Trap 3: BST Operations are Always O(log n)**
❌ **Wrong:** "BST search is always O(log n)"
✔ **Truth:** Only when balanced! Skewed BSTs (elements inserted in sorted order) degrade to O(n). This is why AVL and Red-Black trees exist.

**Trap 4: Height and Depth are the Same**
❌ **Wrong:** "Height and depth are interchangeable"
✔ **Truth:** Height is measured downward (from node to deepest leaf). Depth is measured upward (from root to node). For root: height = tree height, depth = 0.

**Trap 5: Inorder Always Gives Sorted Order**
❌ **Wrong:** "Inorder traversal gives sorted order"
✔ **Truth:** Only for BSTs! Inorder of a regular binary tree doesn't guarantee sorted order — only BSTs have the ordering property.

**Trap 6: Trees Can Have Cycles**
❌ **Wrong:** "A tree can loop back to previous nodes"
✔ **Truth:** Trees are acyclic by definition. If there's a cycle, it's a graph, not a tree. Trees have exactly one path between any two nodes.

**Trap 7: All Nodes Have Two Children**
❌ **Wrong:** "Binary tree means every node has 2 children"
✔ **Truth:** Binary tree means "at most 2 children". Nodes can have 0, 1, or 2 children. Only Full Binary Trees require 0 or 2 (never 1).

**Trap 8: Space Complexity is Always O(n)**
❌ **Wrong:** "Tree operations use O(n) space"
✔ **Truth:** Storage is O(n), but recursion stack is O(h). For balanced trees, stack is O(log n). For skewed trees, stack is O(n) — can cause overflow!

**How to Avoid These Traps**
1. Remember: Binary Tree ≠ BST (ordering matters!)
2. Traversal = O(n) always (visits all nodes)
3. BST performance depends on balance
4. Height ≠ Depth (direction matters)
5. Inorder sorted only for BSTs
6. Trees are acyclic (no cycles)
7. Binary = "at most 2", not "exactly 2"
8. Consider recursion stack space`,
        revisionHook: "Traps: Binary Tree ≠ BST, Traversal = O(n), BST needs balance, Height ≠ Depth, Inorder sorted only for BST, Trees acyclic.",
        belAngle: {
            questionStyle: "What is a common mistake students make about tree traversal time complexity?",
            answer: "Students often think traversal is O(log n) because they confuse it with search operations. However, traversal visits every node exactly once, making it O(n) regardless of tree shape. Only operations that depend on path length (like search) have O(log n) complexity for balanced trees.",
            confusion: "Don't confuse traversal O(n) with search O(log n). Traversal must visit all nodes, so it's always O(n). Search can eliminate half the tree at each step, giving O(log n) for balanced trees. Also, remember that traversal complexity doesn't depend on tree shape — it's always O(n) because you visit every node."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-red-600 mb-3 sm:mb-4">Module 7 Traps!</h3>
                
                <div className="bg-red-50 border-2 border-red-300 p-2 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <span className="text-lg sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                    <span className="font-bold text-[10px] sm:text-sm md:text-base">Trap:</span> <span className="text-[10px] sm:text-sm md:text-base">Assuming all Binary Trees are BSTs.</span>
                    <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm md:text-base">✔ Truth:</span> <span className="text-[10px] sm:text-sm md:text-base">Only if Left &lt; Root &lt; Right. Binary tree = structure, BST = structure + ordering.</span>
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-2 sm:p-4 rounded transform -rotate-1 shadow-sm">
                    <span className="text-lg sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                    <span className="font-bold text-[10px] sm:text-sm md:text-base">Trap:</span> <span className="text-[10px] sm:text-sm md:text-base">Thinking Traversal is O(log n).</span>
                    <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm md:text-base">✔ Truth:</span> <span className="text-[10px] sm:text-sm md:text-base">Traversal visits EVERY node, so it is O(n). Height only affects search/insert/delete.</span>
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-2 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <span className="text-lg sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                    <span className="font-bold text-[10px] sm:text-sm md:text-base">Trap:</span> <span className="text-[10px] sm:text-sm md:text-base">BST operations are always O(log n).</span>
                    <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm md:text-base">✔ Truth:</span> <span className="text-[10px] sm:text-sm md:text-base">Only when balanced! Skewed BSTs degrade to O(n). Insert sorted order = skewed tree.</span>
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-2 sm:p-4 rounded transform -rotate-1 shadow-sm">
                    <span className="text-lg sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                    <span className="font-bold text-[10px] sm:text-sm md:text-base">Trap:</span> <span className="text-[10px] sm:text-sm md:text-base">Height and Depth are the same.</span>
                    <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm md:text-base">✔ Truth:</span> <span className="text-[10px] sm:text-sm md:text-base">Height goes DOWN (node to leaf), Depth goes UP (root to node). Different directions!</span>
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-2 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <span className="text-lg sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                    <span className="font-bold text-[10px] sm:text-sm md:text-base">Trap:</span> <span className="text-[10px] sm:text-sm md:text-base">Inorder traversal always gives sorted order.</span>
                    <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm md:text-base">✔ Truth:</span> <span className="text-[10px] sm:text-sm md:text-base">Only for BSTs! Regular binary trees don't have ordering property.</span>
                </div>

                <SketchCard title="How to Avoid Traps" className="bg-yellow-50">
                    <div className="text-xs sm:text-sm space-y-2">
                        <p><strong>1.</strong> Remember: Binary Tree ≠ BST (ordering matters!)</p>
                        <p><strong>2.</strong> Traversal = O(n) always (visits all nodes)</p>
                        <p><strong>3.</strong> BST performance depends on balance</p>
                        <p><strong>4.</strong> Height ≠ Depth (direction matters)</p>
                        <p><strong>5.</strong> Inorder sorted only for BSTs</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: []
    },
    {
        id: '712',
        module: MODULE_NAME,
        title: 'Summary & Cheat Sheet',
        shortTitle: '12. Summary',
        type: SectionType.SUMMARY,
        slug: 'tree-summary',
        definition: "Trees are non-linear, hierarchical data structures. Binary trees allow at most 2 children per node. BSTs add ordering (Left < Root < Right) enabling O(log n) search. Traversal is O(n), operations depend on height. Balanced trees give O(log n), skewed trees give O(n).",
        why: "This cheat sheet consolidates key facts for quick exam review. Memorizing these shortcuts helps you answer questions quickly and avoid common mistakes. These are the essential facts that appear repeatedly in exams.",
        example: "Quick recall: 'Tree = hierarchical, BST = ordered, Balanced = O(log n), Skewed = O(n), Traversal = O(n), Inorder(BST) = sorted.' These one-liners help you answer questions without recalculating everything.",
        story: `**The Golden Rules of Trees**

**Core Concepts**
1. **Tree = Non-linear, Hierarchical** — branches in multiple directions, parent-child relationships
2. **Binary Tree = At most 2 children** — not exactly 2, can have 0, 1, or 2
3. **BST = Binary Tree + Ordering** — Left < Root < Right property
4. **Height matters** — Balanced = O(log n), Skewed = O(n)

**Key Formulas**
- **Max nodes in perfect tree:** 2^(h+1) - 1
- **Min height for n nodes:** ⌈log₂(n+1)⌉ - 1
- **Edges in tree:** n - 1 (every node except root has 1 incoming edge)
- **Leaves in full binary tree:** (n+1)/2

**Traversal Orders**
- **Preorder:** Root → Left → Right (process root first)
- **Inorder:** Left → Root → Right (process root middle)
- **Postorder:** Left → Right → Root (process root last)
- **Memory:** PRE = Process Root Early, IN = In middle, POST = Last

**Complexity Cheat Sheet**
- **Balanced BST:** Search/Insert/Delete = O(log n), Traversal = O(n)
- **Skewed BST:** Search/Insert/Delete = O(n), Traversal = O(n)
- **Space:** Storage = O(n), Recursion stack = O(h)

**Special Properties**
- **Inorder(BST) = Sorted** — only for BSTs, not regular binary trees
- **Perfect tree:** All leaves at same level, max nodes for given height
- **Complete tree:** Can be stored in array efficiently (heaps)

**Common Mistakes to Avoid**
- Binary Tree ≠ BST (ordering matters!)
- Traversal ≠ O(log n) (it's O(n))
- BST ≠ Always O(log n) (only when balanced)
- Height ≠ Depth (different directions)

**Exam Strategy**
1. Identify tree type first (binary tree vs BST)
2. Check if balanced (affects complexity)
3. Remember traversal is always O(n)
4. Use formulas for node/height calculations
5. Watch for skewed tree traps`,
        revisionHook: "Tree: Non-linear, hierarchical. BST: Left < Root < Right. Balanced = O(log n), Skewed = O(n). Traversal = O(n). Inorder(BST) = sorted.",
        belAngle: {
            questionStyle: "What are the key facts to remember about trees for exams?",
            answer: "Key facts: Trees are non-linear and hierarchical. Binary trees have at most 2 children. BSTs add ordering property (Left < Root < Right) enabling O(log n) search when balanced. Traversal is always O(n). Inorder traversal of BST gives sorted order. Balanced trees give O(log n) operations, skewed trees give O(n).",
            confusion: "Don't memorize without understanding. Know WHY these facts are true. Also, remember that these shortcuts assume balanced trees — always check if the question mentions skewed trees, which change the complexity to O(n)."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <SketchCard title="Module 7 Cheat Sheet" className="bg-yellow-50">
                    <div className="space-y-3 sm:space-y-4">
                        <div>
                            <h3 className="font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3">Core Facts</h3>
                            <ul className="space-y-2 text-xs sm:text-sm md:text-base font-bold">
                                <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-4 h-4 sm:w-5 sm:h-6 flex-shrink-0" /> Non-Linear, Hierarchical Data Structure</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-4 h-4 sm:w-5 sm:h-6 flex-shrink-0" /> Binary Tree = At most 2 children</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-4 h-4 sm:w-5 sm:h-6 flex-shrink-0" /> BST = Binary Tree + Ordering (Left &lt; Root &lt; Right)</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-4 h-4 sm:w-5 sm:h-6 flex-shrink-0" /> Inorder(BST) = Sorted Order</li>
                            </ul>
                        </div>

                        <div className="border-t-2 border-yellow-300 pt-3 sm:pt-4">
                            <h3 className="font-bold text-sm sm:text-base md:text-lg mb-2">Complexity</h3>
                            <ul className="space-y-2 text-xs sm:text-sm font-bold">
                                <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 flex-shrink-0" /> Balanced: Search/Insert/Delete = O(log n)</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 text-red-600 w-4 h-4 flex-shrink-0" /> Skewed: Search/Insert/Delete = O(n)</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 text-blue-600 w-4 h-4 flex-shrink-0" /> Traversal = O(n) always</li>
                                <li className="flex items-center"><CheckCircle className="mr-2 text-purple-600 w-4 h-4 flex-shrink-0" /> Space: Storage O(n), Stack O(h)</li>
                            </ul>
                        </div>

                        <div className="border-t-2 border-yellow-300 pt-3 sm:pt-4">
                            <h3 className="font-bold text-sm sm:text-base md:text-lg mb-2">Formulas</h3>
                            <ul className="space-y-2 text-xs sm:text-sm font-mono">
                                <li>• Max nodes (perfect): 2^(h+1) - 1</li>
                                <li>• Edges in tree: n - 1</li>
                                <li>• Leaves (full): (n+1)/2</li>
                            </ul>
                        </div>
                    </div>
                </SketchCard>

                <div className="bg-blue-50 p-2.5 sm:p-4 border-l-4 border-blue-500 rounded shadow-sm">
                    <h3 className="font-bold text-base sm:text-lg md:text-xl mb-2">Traversal Memory Aid</h3>
                    <div className="text-xs sm:text-sm space-y-1">
                        <p><strong>PRE</strong>order = Process Root <strong>Early</strong> (before children)</p>
                        <p><strong>IN</strong>order = Process Root <strong>In</strong> the middle (between children)</p>
                        <p><strong>POST</strong>order = Process Root <strong>Last</strong> (after children)</p>
                    </div>
                </div>

                <SketchCard title="Quick Reference">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div>
                            <strong className="text-green-700">✓ Remember</strong>
                            <ul className="list-disc pl-4 mt-1 space-y-1">
                                <li>Tree = Hierarchical</li>
                                <li>BST = Ordered</li>
                                <li>Balanced = Fast</li>
                                <li>Traversal = O(n)</li>
                            </ul>
                        </div>
                        <div>
                            <strong className="text-red-700">✗ Avoid</strong>
                            <ul className="list-disc pl-4 mt-1 space-y-1">
                                <li>Binary Tree = BST</li>
                                <li>Traversal = O(log n)</li>
                                <li>BST always O(log n)</li>
                                <li>Height = Depth</li>
                            </ul>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: []
    }
];
