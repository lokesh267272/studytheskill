import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    NodeAnatomy,
    ScatteredMemory,
    LLTypes,
    LinkedListPlayground,
    LLvsArray
} from '../components/LinkedListVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import { module4Telugu } from './data_module4_telugu';

const MODULE_NAME = "Module 4: Linked Lists";

export const module4Data: ContentSection[] = [
    {
        // Topic 401: Merged "What is a Linked List?" + "Anatomy of a Node"
        id: '401',
        module: MODULE_NAME,
        title: 'What is a Linked List? (The Scavenger Hunt)',
        shortTitle: '1. Introduction & Node Structure',
        type: SectionType.INTRO,
        slug: 'what-is-a-linked-list',
        definition: "A linked list is a linear data structure where elements (nodes) are stored in non-contiguous memory. Each node contains data and a pointer to the next node — like a scavenger hunt where each clue leads to the next. A node is the fundamental building block: a container with two pockets — data and a pointer.",
        why: "Linked lists power undo/redo stacks, browser history, and playlists. When you need frequent insertions/deletions without shifting elements, arrays struggle — linked lists shine. Understanding node structure is crucial because every operation manipulates these containers.",
        example: "Imagine a scavenger hunt: 'Go to the oak tree' → 'Look under the rock' → 'Check the mailbox'. Each clue (node) has two parts: the instruction (data) and where to go next (pointer). You can't jump to clue 3 without following clue 2. That's sequential access.",
        story: `**The Scavenger Hunt Analogy**
Each clue (node) has two parts: the instruction (data) and where to go next (pointer). You don't know where clue 3 is until you reach clue 2.

**The Node: Two-Pocket Design**
Think of a node like a backpack with two pockets:
- **Pocket 1 (Data):** The actual value you're storing (integer, string, object, etc.)
- **Pocket 2 (Pointer):** The memory address of the next node (or NULL if it's the last one)

**Non-Contiguous Memory**
Unlike arrays (houses on a street), nodes can live anywhere in memory. The pointer is the only link. No need for a huge empty block — use scattered free space.

**Memory Allocation**
Nodes live in the heap (dynamic memory). Unlike arrays, you don't reserve space upfront. Each node is created on-demand with \`malloc\` (C) or \`new\` (C++/Java).

**The NULL Sentinel**
The last node's pointer is NULL — this is your stop sign. When traversing, checking \`temp != NULL\` prevents crashes and marks the end of the list.

**Size Calculation**
Node size = sizeof(data) + sizeof(pointer). On a 64-bit system, a pointer is 8 bytes. So a node storing an int (4 bytes) takes 12 bytes total — 4 for data, 8 for the pointer.

**The Trade-off**
You gain: easy insert/delete at head (O(1)). You lose: random access. To reach node 5, you must traverse 1→2→3→4→5.`,
        revisionHook: "Linked List = Nodes + Pointers. Node = Data + Next Pointer. No contiguous block. Access O(n), Insert at Head O(1).",
        belAngle: {
            questionStyle: "How does a linked list differ from an array in memory, and what does a node contain?",
            answer: "Linked list uses non-contiguous memory — nodes can be anywhere. Arrays require contiguous blocks. Each node contains data and a pointer to the next node. The pointer stores the memory address (location) of the next node, not the value itself.",
            confusion: "Don't confuse 'dynamic size' with 'random access'. Linked lists grow easily but you cannot jump to index i — you must traverse. Also, don't confuse the pointer (address) with the data (value). The pointer tells you WHERE the next node is, not WHAT it contains."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <p className="text-base md:text-xl">
                    Imagine a <Highlight>Scavenger Hunt</Highlight>.
                </p>
                <SketchCard title="The Clues">
                    <p className="text-center italic mb-3 md:mb-4 text-sm md:text-base">"Go to the big oak tree." &rarr; "Look under the rock." &rarr; "Check the mailbox." &rarr; ❌ (End)</p>
                    <div className="flex items-center justify-center gap-1 md:gap-2 text-lg md:text-2xl font-hand">
                        📦 ➡ 📦 ➡ 📦 ➡ ❌
                    </div>
                    <p className="text-center mt-2 text-xs md:text-sm text-gray-600">
                        You don't know where the 3rd item is until you find the 2nd one!
                    </p>
                </SketchCard>
                <div className="space-y-2">
                    <h3 className="font-bold text-base md:text-xl">Core Concept:</h3>
                    <ul className="list-disc pl-4 md:pl-6 space-y-1.5 md:space-y-2 text-sm md:text-lg">
                        <li>It is a collection of <strong>Nodes</strong> (Clues).</li>
                        <li>Each Node has:
                            <ul className="list-disc pl-4 md:pl-6 mt-1 text-xs md:text-base">
                                <li><span className="text-blue-600 font-bold">Data</span> (The Treasure)</li>
                                <li><span className="text-red-600 font-bold">Next</span> (Address of the next clue)</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div className="border-t-2 border-gray-300 pt-4 md:pt-6 mt-4 md:mt-6">
                    <p className="text-sm md:text-lg mb-3 md:mb-4">Think of a Node like a <Highlight>Backpack</Highlight>.</p>
                    <div className="flex justify-center gap-4 md:gap-8">
                        <div className="bg-white border-2 border-black p-3 md:p-4 rounded shadow-lg w-full max-w-[240px] md:w-64">
                            <div className="bg-blue-100 p-1.5 md:p-2 border border-blue-300 mb-2 text-center rounded text-xs md:text-sm">
                                <strong>Pocket 1: Data</strong><br />
                                (The Stuff)
                            </div>
                            <div className="bg-red-100 p-1.5 md:p-2 border border-red-300 text-center rounded text-xs md:text-sm">
                                <strong>Pocket 2: Pointer</strong><br />
                                (Map to next friend)
                            </div>
                        </div>
                    </div>
                    <CodeSnippet
                        title="C/C++ Struct Representation"
                        code={`
struct Node {
    int data;       // Pocket 1
    struct Node* next; // Pocket 2 (The Map)
};

// Getting memory from the Heap (Ram)
struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));`}
                    />
                </div>
            </div>
        ),
        mcqs: [
            { id: 401, question: "Linked list stores elements in?", options: ["Contiguous memory", "Non-contiguous memory", "Stack memory"], correctIndex: 1, explanation: "Nodes can be anywhere in the heap." },
            { id: 402, question: "Each node contains?", options: ["Only Data", "Only Pointer", "Data + Pointer"], correctIndex: 2, explanation: "Value plus link to the next one." },
            { id: 4001, question: "Can we easily move a node in memory?", options: ["Yes, just update pointers", "No, it is fixed", "Only if we copy the array"], correctIndex: 0, explanation: "Since they are not contiguous, moving them is logical, not physical shifting." },
            { id: 403, question: "Pointer in node stores?", options: ["Value of next node", "Address of next node", "Null"], correctIndex: 1, explanation: "It points to the memory location of the next node." },
            { id: 404, question: "Last node points to?", options: ["First node", "Null", "Random address"], correctIndex: 1, explanation: "Null indicates the end of the list." },
            { id: 4002, question: "Size of a Node depends on?", options: ["Data Type + Pointer Size", "Just Data", "Fixed 4 bytes"], correctIndex: 0, explanation: "It must hold the data AND the address." }
        ]
    },
    {
        // Topic 402: Memory View (renumbered from 403)
        id: '402',
        module: MODULE_NAME,
        title: 'Memory: Islands in the Ocean',
        shortTitle: '2. Memory View',
        type: SectionType.VISUALIZATION,
        slug: 'memory-islands-in-the-ocean',
        definition: "Linked lists use non-contiguous memory — nodes are scattered like islands in an ocean, connected only by pointers (boats). Unlike arrays (houses on a street), nodes can be anywhere memory is free.",
        why: "This design allows efficient use of fragmented memory. Arrays need one big empty block, but linked lists can use tiny scattered pieces. This is why dynamic allocation works so well.",
        example: "Arrays are like a row of houses on Main Street — all neighbors, easy to walk between. Linked lists are like islands — you need a boat (pointer) to travel between them. Island 1 might be near the coast, Island 2 in the middle of the ocean, Island 3 back near the shore.",
        story: `**The Memory Landscape**
When you create nodes dynamically, the operating system finds free memory slots — wherever they are. Node 1 might be at address 1000, Node 2 at 5000, Node 3 at 2000. No pattern, no requirement to be neighbors.

**Why This Matters**
- **Fragmented Memory Friendly:** If RAM has small gaps (100 bytes here, 200 bytes there), arrays can't use them. Linked lists can!
- **No Reallocation:** Adding a node doesn't require moving existing nodes. Just find any free spot and link it.
- **Cache Performance Trade-off:** Arrays are cache-friendly (neighbors loaded together). Linked lists aren't — jumping between islands is slower for CPUs.

**The Pointer Bridge**
The only way to get from Island A to Island B is the pointer. Lose the pointer? You're stranded. This is why pointer manipulation is critical — one wrong assignment breaks the chain.`,
        revisionHook: "Linked Lists = Islands (non-contiguous). Arrays = Street (contiguous).",
        belAngle: {
            questionStyle: "Why can linked lists use fragmented memory efficiently?",
            answer: "Because nodes don't need to be neighbors. Each node can be allocated anywhere there's free space, and pointers connect them. Arrays require one contiguous block.",
            confusion: "Don't think 'scattered = inefficient'. Scattered allows using small memory gaps that arrays waste. The trade-off is slower cache performance, not memory waste."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <p className="text-sm md:text-lg">Arrays are like houses on a street (Neighbors). <br />Linked Lists are like <Highlight>Islands</Highlight> in an ocean.</p>
                <ScatteredMemory />
                <p className="text-center text-xs md:text-sm mt-2 px-2">
                    You can't walk from Island 1 to Island 2. You need a <strong>Pointer (Boat)</strong> to get there.
                </p>
                <div className="bg-blue-50 p-3 md:p-4 border-l-4 border-blue-500 text-xs md:text-sm">
                    <strong>Why is this good?</strong>
                    <p className="mt-1">We don't need a huge empty block of land. We can build an island anywhere there is a tiny spot of free space!</p>
                </div>
            </div>
        ),
        mcqs: [
            { id: 405, question: "Linked list uses contiguous memory?", options: ["Yes", "No"], correctIndex: 1, explanation: "That is the definition of Arrays, not Lists." },
            { id: 406, question: "Advantage of non-contiguous memory?", options: ["Faster access", "Efficient memory utilization for fragmented RAM", "Less space"], correctIndex: 1, explanation: "Can use fragmented free space that arrays cannot." },
            { id: 4003, question: "Islands analogy refers to?", options: ["Nodes scattered in memory", "Arrays grouped together", "CPU cores"], correctIndex: 0, explanation: "Each node is an independent block connected by a bridge (pointer)." }
        ]
    },
    {
        // Topic 403: Types (renumbered from 404)
        id: '403',
        module: MODULE_NAME,
        title: 'Types of Linked Lists',
        shortTitle: '3. Types',
        type: SectionType.CONCEPT,
        slug: 'types-of-linked-lists',
        definition: "There are three main types: Singly Linked List (one-way, forward only), Doubly Linked List (two-way, forward and backward), and Circular Linked List (the end connects back to the start, forming a loop).",
        why: "Each type solves different problems. Singly is memory-efficient for one-way traversal. Doubly enables backward navigation (like browser history). Circular is perfect for round-robin scheduling or rotating buffers.",
        example: "Singly is like a one-way street — you can only go forward. Doubly is like a two-way street with a back button. Circular is like a roundabout — you keep going in circles.",
        story: `**1. Singly Linked List (One-Way Street)**
Each node has ONE pointer: \`next\`. You can only move forward. To go back, you must start from the head again.

- **Memory:** Most efficient (1 pointer per node)
- **Use Cases:** Stacks, simple queues, when you only traverse forward
- **Limitation:** No backward traversal without starting over

**2. Doubly Linked List (Two-Way Street)**
Each node has TWO pointers: \`next\` (forward) and \`prev\` (backward). You can navigate both directions.

- **Memory:** Less efficient (2 pointers per node = double the overhead)
- **Use Cases:** Browser history (back/forward buttons), undo/redo systems, when you need bidirectional traversal
- **Advantage:** O(1) deletion of a node if you have a pointer to it (no need to traverse to find previous)

**3. Circular Linked List (The Loop)**
The last node's \`next\` points back to the head (or first node). No NULL at the end — it's a circle.

- **Memory:** Same as singly/doubly (just the last pointer changes)
- **Use Cases:** Round-robin scheduling, rotating buffers, when you need to cycle through elements infinitely
- **Trick:** Traversal needs a stop condition (check if you've returned to start) instead of checking for NULL`,
        revisionHook: "Singly = 1 pointer. Doubly = 2 pointers. Circular = loop (no NULL at end).",
        belAngle: {
            questionStyle: "When should you use a doubly linked list over a singly linked list?",
            answer: "When you need backward traversal (like browser back button) or when you need to delete a node in O(1) time given only a pointer to that node. Otherwise, singly is more memory-efficient.",
            confusion: "Don't use doubly 'just because'. The extra pointer costs memory. Only use it when you actually need backward navigation or O(1) deletion without traversal."
        },
        content: (
            <div className="space-y-6 md:space-y-8">
                <div>
                    <h4 className="font-bold text-base md:text-xl mb-2 text-blue-600">1. Singly Linked List (One-Way Street)</h4>
                    <p className="mb-2 text-xs md:text-sm">You can go forward, but you can't look back.</p>
                    <LLTypes type="SINGLY" />
                </div>
                <div className="border-t-2 border-dashed border-gray-300 pt-3 md:pt-4">
                    <h4 className="font-bold text-base md:text-xl mb-2 text-purple-600">2. Doubly Linked List (Two-Way Street)</h4>
                    <p className="mb-2 text-xs md:text-sm">Each node has a "Back" button (Prev Pointer).</p>
                    <LLTypes type="DOUBLY" />
                </div>
                <div className="border-t-2 border-dashed border-gray-300 pt-3 md:pt-4">
                    <h4 className="font-bold text-base md:text-xl mb-2 text-green-600">3. Circular Linked List (The Loop)</h4>
                    <p className="mb-2 text-xs md:text-sm">The end connects back to the start. Infinite Mario Kart track!</p>
                    <LLTypes type="CIRCULAR" />
                </div>
            </div>
        ),
        mcqs: [
            { id: 407, question: "Which list has two pointers per node?", options: ["Singly", "Doubly", "Circular"], correctIndex: 1, explanation: "Prev and Next pointers." },
            { id: 408, question: "Circular list last node points to?", options: ["Null", "Head", "Middle"], correctIndex: 1, explanation: "It forms a circle." },
            { id: 4004, question: "Which list uses less memory per node?", options: ["Singly Linked List", "Doubly Linked List"], correctIndex: 0, explanation: "Singly only stores 1 pointer, Doubly stores 2." }
        ]
    },
    {
        // Topic 404: Operations (renumbered from 405)
        id: '404',
        module: MODULE_NAME,
        title: 'Operations: Pointer Magic',
        shortTitle: '4. Operations',
        type: SectionType.VISUALIZATION,
        slug: 'operations-pointer-magic',
        definition: "Linked list operations manipulate pointers to insert, delete, and traverse nodes. The key is understanding how pointers break and reform connections — like rearranging a chain by changing which links connect to which.",
        why: "Mastering pointer manipulation is essential for linked lists. Unlike arrays where you shift elements, linked lists just redirect pointers. This makes insertions/deletions at the head extremely fast (O(1)).",
        example: "Inserting at the head is like cutting in line at the front — you just tell the new person to point to the old first person, and update the 'head' marker. No one else needs to move!",
        story: `**Traversal: Following the Chain**
To visit every node, you start at \`head\` and follow pointers:
\`\`\`
temp = head;
while (temp != NULL) {
    // Do something with temp->data
    temp = temp->next;  // Move to next node
}
\`\`\`
The magic is \`temp = temp->next\` — this doesn't move the node, it moves your reference to point at the next node's address.

**Insertion at Head: O(1)**
1. Create new node
2. Set new node's \`next\` to current head
3. Update head to point to new node
No traversal needed — instant!

**Insertion at Tail: O(n)**
You must traverse to find the last node (the one with \`next == NULL\`), then link it. This is why tail insertion is slower.

**Deletion: The Pointer Dance**
To delete a node, you must update the previous node's \`next\` pointer to skip the deleted node. In singly linked lists, you need to keep track of the previous node during traversal.`,
        revisionHook: "Insert at Head = O(1). Insert at Tail = O(n). Traversal = follow pointers until NULL.",
        belAngle: {
            questionStyle: "What is the time complexity of inserting a node at the beginning of a linked list?",
            answer: "O(1) — constant time. You just create the node, set its next to head, and update head. No traversal needed.",
            confusion: "Don't confuse 'insert at beginning' with 'insert at position i'. Beginning is O(1), but inserting at position i requires traversing i nodes first, making it O(i) or O(n) worst case."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <p className="text-sm md:text-lg">Watch how links break and reform.</p>
                <div className="bg-yellow-100 p-2 md:p-3 text-center rounded border border-yellow-300 mb-2 text-xs md:text-sm">
                    <strong>Try "Insert at Head"</strong>. It is super fast!
                </div>
                <LinkedListPlayground />
                <CodeSnippet
                    title="The Traversal Loop"
                    code={`
// Printing the Scavenger Hunt
struct Node* temp = head;

while (temp != NULL) {
    printf("%d -> ", temp->data);
    temp = temp->next; // Move to next clue
}
printf("NULL");`}
                />
            </div>
        ),
        mcqs: [
            { id: 409, question: "Which operation is fastest in Singly Linked List?", options: ["Insert at End", "Insert at Beginning", "Search"], correctIndex: 1, explanation: "No traversal needed if you have Head pointer. O(1)." },
            { id: 410, question: "Deletion at beginning takes?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 0, explanation: "Just move Head to Head->Next." },
            { id: 418, question: "Can you access the 5th element of a Linked List directly?", options: ["Yes", "No"], correctIndex: 1, explanation: "No, you must traverse from the head." }
        ]
    },
    {
        // Topic 405: Merged "Time Complexity" + "Space Complexity"
        id: '405',
        module: MODULE_NAME,
        title: 'Complexity Analysis: Time & Space',
        shortTitle: '5. Complexity Analysis',
        type: SectionType.CONCEPT,
        slug: 'complexity-analysis',
        definition: "Time complexity measures how operations scale with list size. Linked lists excel at head operations (O(1)) but require traversal for access/search (O(n)). Space complexity is O(n) for n nodes, but each node requires extra memory for pointers — a 'hidden tax' that arrays don't pay.",
        why: "Understanding complexity helps you choose the right data structure. If you need frequent head insertions, linked lists win. If you need random access, arrays win. Space overhead matters for small data types — storing 100 integers takes 3x more memory than arrays due to pointer overhead.",
        example: "Time: Accessing the 5th element — Arrays jump directly (O(1)). Linked lists must traverse 5 nodes (O(n)). But inserting at the front — Arrays shift everyone (O(n)), linked lists just update two pointers (O(1)). Space: Array of 100 integers = 400 bytes. Linked list = 1200 bytes (400 data + 800 pointers).",
        story: `**Time Complexity**

**Access / Search: O(n)**
You cannot jump to index i. You must start at head and traverse i nodes. Worst case: element is at the end or not found = n steps.

**Insert at Head: O(1)**
The golden operation! No traversal needed. Create node, link it, update head. Three pointer assignments, always constant time.

**Insert at Tail: O(n)**
You must traverse to find the last node (the one pointing to NULL). Then link it. This is why maintaining a \`tail\` pointer helps — it makes tail insertion O(1) too.

**Insert at Position i: O(i) or O(n)**
You must traverse i nodes to reach position i, then insert. Worst case (i = n) is O(n).

**Delete at Head: O(1)**
Just move head to head->next. Free the old head. No traversal.

**Delete at Tail: O(n)**
You need to find the second-to-last node to update its pointer to NULL. This requires traversal. Again, a \`tail\` pointer helps but deletion still needs the previous node.

**Delete at Position i: O(i) or O(n)**
Traverse to position i, update previous node's pointer. Worst case O(n).

**Space Complexity**

**The Memory Breakdown**
For a singly linked list storing integers:
- Each integer: 4 bytes (data)
- Each pointer: 8 bytes (on 64-bit systems)
- **Total per node: 12 bytes**

For 100 nodes: 1200 bytes total (400 data + 800 pointers)

**The Array Comparison**
An array of 100 integers: 400 bytes total. No pointers needed because elements are neighbors — the computer calculates addresses mathematically.

**When Overhead Hurts**
- Small data types (int, char): Overhead is significant (8-byte pointer vs 4-byte int = 2x)
- Large data types (objects, structs): Overhead is negligible (8-byte pointer vs 100-byte object = 8%)

**Doubly Linked Lists**
Even worse! Two pointers per node = 16 bytes overhead. 100 nodes = 400 data + 1600 pointers = 2000 bytes total.

**The Trade-off**
You pay extra memory for the flexibility of dynamic size and easy insertion/deletion. Sometimes it's worth it, sometimes arrays are better.`,
        revisionHook: "Time: Access/Search = O(n). Insert/Delete at Head = O(1). Insert/Delete at Tail = O(n). Space: O(n) + pointer overhead.",
        belAngle: {
            questionStyle: "What is the time complexity of deleting the last node, and why does space complexity include overhead?",
            answer: "Delete at tail is O(n) — you must traverse to find the second-to-last node. Space is O(n) but with pointer overhead — each node needs extra memory for pointers (8 bytes per pointer on 64-bit systems), making it less memory-efficient than arrays for small data types.",
            confusion: "Don't confuse 'delete last node' with 'delete first node'. First is O(1), last is O(n). Also, don't forget the pointer overhead! Space is O(n) but the constant factor is higher than arrays due to pointer storage."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <div className="overflow-x-auto -mx-2 md:mx-0">
                    <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[500px] md:min-w-0">
                        <thead>
                            <tr className="bg-black text-white">
                                <th className="p-2 md:p-3 text-xs md:text-sm">Action</th>
                                <th className="p-2 md:p-3 text-xs md:text-sm">Speed</th>
                                <th className="p-2 md:p-3 text-xs md:text-sm">Analogy</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Access / Search</td>
                                <td className="p-2 md:p-3 text-red-600 font-bold text-xs md:text-sm">O(n)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Asking everyone "Are you Bob?" until you find him.</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Insert (Head)</td>
                                <td className="p-2 md:p-3 text-green-600 font-black text-sm md:text-lg">O(1)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Cutting in line at the very front.</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Insert (Tail)</td>
                                <td className="p-2 md:p-3 text-red-600 font-bold text-xs md:text-sm">O(n)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Walking to the back of the line to join.</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Insert (Position i)</td>
                                <td className="p-2 md:p-3 text-red-600 font-bold text-xs md:text-sm">O(i) or O(n)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Walking to position i, then inserting.</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Delete (Head)</td>
                                <td className="p-2 md:p-3 text-green-600 font-black text-sm md:text-lg">O(1)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Removing the first person in line — instant!</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Delete (Tail)</td>
                                <td className="p-2 md:p-3 text-red-600 font-bold text-xs md:text-sm">O(n)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Finding the second-to-last person to update their pointer.</td>
                            </tr>
                            <tr className="border-b border-gray-300">
                                <td className="p-2 md:p-3 font-bold text-xs md:text-sm">Delete (Position i)</td>
                                <td className="p-2 md:p-3 text-red-600 font-bold text-xs md:text-sm">O(i) or O(n)</td>
                                <td className="p-2 md:p-3 text-[10px] md:text-sm">Walking to position i, then updating previous node's pointer.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="bg-red-50 p-3 md:p-4 border-2 border-red-200 rounded shadow-sm mt-4 md:mt-6">
                    <p className="font-bold text-red-800 text-sm md:text-lg">Space Complexity: The Hidden Tax</p>
                    <p className="text-xs md:text-base">Space Complexity is <Highlight>O(n)</Highlight>. But there is a catch!</p>
                    <p className="mt-2 text-xs md:text-sm">Every node needs extra memory for the <span className="font-mono">next</span> pointer.</p>
                    <div className="flex justify-center mt-3 md:mt-4 gap-1.5 md:gap-2 flex-wrap">
                        <div className="bg-white border-2 border-black p-1.5 md:p-2 rounded text-[10px] md:text-sm">Data (4 bytes)</div>
                        <div className="bg-blue-200 border-2 border-black p-1.5 md:p-2 rounded text-[10px] md:text-sm">Pointer (8 bytes)</div>
                    </div>
                    <p className="mt-2 text-[10px] md:text-xs text-center text-gray-600">You pay for the map to the next treasure!</p>
                    <p className="mt-2 md:mt-3 text-xs md:text-sm">For 100 integers: Array = 400 bytes. Linked List = 1200 bytes (3x more!)</p>
                </div>
            </div>
        ),
        mcqs: [
            { id: 411, question: "Access time in linked list?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "You cannot jump to index i." },
            { id: 412, question: "Best operation in linked list vs array?", options: ["Random Access", "Dynamic Insertion", "Sorting"], correctIndex: 1, explanation: "Inserting without shifting elements." },
            { id: 4005, question: "Why is search O(n)?", options: ["Must check nodes one by one", "Math calculation", "It is O(1)"], correctIndex: 0, explanation: "Sequential traversal is required." },
            { id: 413, question: "Linked list uses extra memory for?", options: ["Data", "Pointers", "Indexing"], correctIndex: 1, explanation: "Pointers allow the chaining mechanism." },
            { id: 4006, question: "On a 64-bit system, a pointer typically takes?", options: ["4 bytes", "8 bytes", "1 byte"], correctIndex: 1, explanation: "Memory addresses are 64-bit (8 bytes)." },
            { id: 4007, question: "Is Linked List space complexity O(n)?", options: ["Yes", "No, O(1)", "O(n^2)"], correctIndex: 0, explanation: "Space grows linearly with valid nodes." }
        ]
    },
    {
        // Topic 406: Merged "LL vs Array" + "Pros & Cons"
        id: '406',
        module: MODULE_NAME,
        title: 'When to Use: Linked List vs Array',
        shortTitle: '6. LL vs Array & Trade-offs',
        type: SectionType.VISUALIZATION,
        slug: 'linked-list-vs-array',
        definition: "Arrays excel at random access (O(1)) and cache performance but struggle with insertions/deletions in the middle (O(n)). Linked lists excel at head insertions/deletions (O(1)) and dynamic size but require traversal for access (O(n)). Understanding these trade-offs helps you choose the right structure.",
        why: "Choosing the right structure prevents performance bottlenecks. Need fast lookups by index? Use arrays. Need frequent insertions at the beginning? Use linked lists. Understanding pros and cons helps you make informed decisions — don't use linked lists everywhere, use them where their strengths matter.",
        example: "Arrays are like a train — cars are rigidly connected, easy to jump to car 10, but adding a car in the middle requires unhooking everything. Linked lists are like a convoy — vehicles follow each other, hard to find vehicle 10 (must radio everyone), but easy to add a vehicle anywhere by just updating who follows whom.",
        story: `**The Showdown: Arrays vs Linked Lists**

**Random Access: Arrays Win**
Arrays: \`arr[1000]\` = instant (O(1)). Calculate address, jump there.
Linked Lists: Must traverse 1000 nodes (O(n)). No direct access.

**Insertion at Head: Linked Lists Win**
Arrays: Shift all n elements right (O(n)).
Linked Lists: Update two pointers (O(1)).

**Memory Efficiency: Arrays Win (Usually)**
Arrays: Just data, no overhead.
Linked Lists: Data + pointers. For small data types, pointers can be larger than data.

**Cache Performance: Arrays Win**
Arrays: Neighbors loaded together into CPU cache = faster.
Linked Lists: Scattered memory = cache misses = slower.

**Dynamic Size: Linked Lists Win**
Arrays: Fixed size (mostly). Need more? Reallocate and copy.
Linked Lists: Grow one node at a time, no reallocation needed.

**Pros of Linked Lists ✅**

**1. Dynamic Size**
Grow and shrink as needed. No need to pre-allocate or guess size. Perfect for unpredictable data.

**2. Efficient Head Operations**
Insert/delete at head is O(1). This makes linked lists perfect for stacks (LIFO) and queues (FIFO with tail pointer).

**3. No Shifting**
Inserting/deleting doesn't require moving other elements. Just update pointers. This is huge for large datasets.

**4. Memory Efficiency for Fragmented RAM**
Can use scattered free memory that arrays can't touch.

**Cons of Linked Lists ❌**

**1. No Random Access**
Cannot jump to index i. Must traverse from head. O(n) access time.

**2. Extra Memory Overhead**
Pointers take space. For small data types, this overhead is significant (sometimes 2-3x more memory than arrays).

**3. Poor Cache Performance**
Nodes scattered in memory = cache misses = slower than arrays for sequential access.

**4. More Complex Code**
Pointer manipulation is error-prone. One wrong assignment breaks the chain.

**When to Use Each**
- **Arrays:** Random access needed, fixed/mostly-fixed size, cache performance matters
- **Linked Lists:** Frequent insertions/deletions at head, dynamic size, no random access needed`,
        revisionHook: "Array: Fast access O(1), slow insert O(n). Linked List: Slow access O(n), fast insert at head O(1). Pros: Dynamic size, O(1) head ops. Cons: No random access, pointer overhead.",
        belAngle: {
            questionStyle: "When should you prefer a linked list over an array, and what are the main disadvantages?",
            answer: "Use linked lists when you need frequent insertions/deletions at the beginning (O(1) vs O(n)), dynamic size without reallocation, or when you don't need random access. Main disadvantages: no random access (O(n) instead of O(1)), extra memory overhead for pointers, and poor cache performance.",
            confusion: "Don't choose linked lists 'just because'. If you need random access or cache performance, arrays are better. Linked lists excel at head operations and dynamic growth, but sacrifice access speed and memory efficiency."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <p className="text-sm md:text-base">Which one should you choose?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    <div className="bg-white p-2.5 md:p-3 border-2 border-black rounded shadow-sm">
                        <h4 className="font-bold text-center mb-1.5 md:mb-2 text-xs md:text-sm">Array (The Train)</h4>
                        <p className="text-xs md:text-sm">Cars are hooked together rigidly.</p>
                        <ul className="text-[10px] md:text-xs list-disc pl-3 md:pl-4 mt-1.5 md:mt-2 space-y-0.5">
                            <li>Walk to car 10? Fast (O(1)).</li>
                            <li>Add car in middle? Impossible/Slow.</li>
                        </ul>
                    </div>
                    <div className="bg-highlight p-2.5 md:p-3 border-2 border-black rounded shadow-sm">
                        <h4 className="font-bold text-center mb-1.5 md:mb-2 text-xs md:text-sm">Linked List (Tactical Convoy)</h4>
                        <p className="text-xs md:text-sm">Vehicles following each other.</p>
                        <ul className="text-[10px] md:text-xs list-disc pl-3 md:pl-4 mt-1.5 md:mt-2 space-y-0.5">
                            <li>Find vehicle 10? Radio everyone (O(n)).</li>
                            <li>Add vehicle in middle? Easy! Just tell the guy behind to follow the new guy.</li>
                        </ul>
                    </div>
                </div>
                <LLvsArray />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-6">
                    <SketchCard title="Pros ✅" className="bg-green-50">
                        <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm">
                            <li>📈 <strong>Dynamic Size:</strong> Grow as needed. No full booking required.</li>
                            <li>✂️ <strong>Easy Insert/Delete:</strong> No shifting! Just pointer updates.</li>
                            <li>⚡ <strong>O(1) Head Operations:</strong> Insert/delete at head is instant.</li>
                            <li>🧩 <strong>Fragmented Memory Friendly:</strong> Use scattered free space.</li>
                        </ul>
                    </SketchCard>
                    <SketchCard title="Cons ❌" className="bg-red-50">
                        <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm">
                            <li>🐌 <strong>Slow Access:</strong> No Random Access. Must traverse.</li>
                            <li>⚖️ <strong>Memory Tax:</strong> Pointers take space (2-3x overhead for small data).</li>
                            <li>❄️ <strong>Cache Misses:</strong> Scattered memory = slower CPU access.</li>
                            <li>🐛 <strong>Complex Code:</strong> Pointer manipulation is error-prone.</li>
                        </ul>
                    </SketchCard>
                </div>
            </div>
        ),
        mcqs: [
            { id: 414, question: "Which supports dynamic size?", options: ["Array", "Linked List", "Both"], correctIndex: 1, explanation: "Arrays are fixed (mostly), Lists grow freely." },
            { id: 415, question: "Which gives O(1) random access?", options: ["Linked List", "Array"], correctIndex: 1, explanation: "Math address calculation works only on Arrays." },
            { id: 4008, question: "Which has better Cache Locality?", options: ["Array", "Linked List"], correctIndex: 0, explanation: "Arrays are contiguous blocks, friendly to CPU cache." },
            { id: 416, question: "Main advantage of linked list?", options: ["Fast Search", "Dynamic Size", "Cache Friendly"], correctIndex: 1, explanation: "No need to pre-allocate size." },
            { id: 417, question: "Why linked list is slower than array for access?", options: ["Pointers are slow", "Sequential Traversal needed", "Data is compressed"], correctIndex: 1, explanation: "Must walk the chain." },
            { id: 4009, question: "When to use Linked List?", options: ["Frequent Insert/Delete at head", "Frequent Random Access", "Fixed size data"], correctIndex: 0, explanation: "It excels at dynamic changes." }
        ]
    },
    {
        // Topic 407: Merged "Traps to Avoid" + "Cheat Sheet"
        id: '407',
        module: MODULE_NAME,
        title: 'Summary: Pitfalls & Quick Reference',
        shortTitle: '7. Summary & Pitfalls',
        type: SectionType.SUMMARY,
        slug: 'summary-pitfalls-and-quick-reference',
        definition: "Common mistakes include assuming O(1) access, forgetting NULL checks (leading to crashes), losing pointers during deletion, and not handling edge cases. A quick reference helps recall key facts: Linked lists use non-contiguous memory, access is O(n), head operations are O(1), space is O(n) with pointer overhead.",
        why: "These traps cause bugs, crashes, and memory leaks. Understanding them prevents hours of debugging and teaches defensive programming habits. A cheat sheet helps you recall key facts during exams and interviews — memorize these patterns, they appear in every linked list problem.",
        example: "Trap: Accessing node->data without checking if node is NULL. Result: Segmentation fault crash. Truth: Always check for NULL before dereferencing pointers. Quick Reference: Nodes + Pointers = Chain. Head = Start. NULL = End. O(1) head ops, O(n) everything else.",
        story: `**Common Traps to Avoid**

**Trap 1: Assuming Random Access is O(1)**
Many beginners think \`list[5]\` works like arrays. It doesn't! You must traverse. This misconception leads to writing O(n²) algorithms when O(n) is possible.

**Trap 2: The NULL Pointer Crash**
Accessing \`temp->data\` when \`temp == NULL\` crashes your program. Always check:
\`\`\`
while (temp != NULL) {  // Check FIRST
    // Now safe to access temp->data
    temp = temp->next;
}
\`\`\`

**Trap 3: Losing the Chain During Deletion**
When deleting a node, you must update the previous node's pointer BEFORE freeing memory. Otherwise, you lose the connection to the rest of the list.

**Trap 4: Not Handling Empty Lists**
What if head is NULL? Your traversal loop should handle this gracefully. Always check \`if (head == NULL)\` before operations.

**Trap 5: Memory Leaks**
Every \`malloc\` needs a \`free\`. Forgetting to free deleted nodes causes memory leaks. In long-running programs, this crashes the system.

**Trap 6: Modifying Head Without Updating**
When inserting/deleting at head, remember to update the \`head\` pointer. Forgetting this means your new node isn't part of the list.

**Quick Reference Cheat Sheet**

**The Core Formula**
Linked List = Collection of Nodes
Node = Data + Next Pointer
Last Node → NULL (except circular)

**Complexity Cheat Sheet**
- Access/Search: O(n) — must traverse
- Insert at Head: O(1) — just update pointers
- Insert at Tail: O(n) — must find last node
- Delete at Head: O(1) — just update head
- Delete at Tail: O(n) — must find second-to-last
- Space: O(n) + pointer overhead

**Common Patterns**

**Traversal Pattern:**
\`\`\`
Node* temp = head;
while (temp != NULL) {
    // Process temp->data
    temp = temp->next;
}
\`\`\`

**Insert at Head Pattern:**
\`\`\`
Node* newNode = createNode(data);
newNode->next = head;
head = newNode;
\`\`\`

**Delete at Head Pattern:**
\`\`\`
if (head != NULL) {
    Node* toDelete = head;
    head = head->next;
    free(toDelete);
}
\`\`\`

**Key Reminders**
- Always check NULL before dereferencing
- Update pointers BEFORE freeing memory
- Empty list: head == NULL
- Single node: head->next == NULL`,
        revisionHook: "Always check NULL. Never assume O(1) access. Update pointers before freeing memory. LL = Nodes + Pointers. Access O(n), Head Ops O(1), Space O(n)+overhead.",
        belAngle: {
            questionStyle: "What happens if you access node->data when node is NULL, and what is the time complexity of finding the length?",
            answer: "Accessing NULL causes a segmentation fault (crash) — you're trying to access memory address 0, which is invalid. Always check for NULL before dereferencing. Finding length is O(n) — you must traverse from head to NULL, counting nodes. There's no way to know the length without visiting every node.",
            confusion: "NULL doesn't mean 'empty data' — it means 'no node exists'. You cannot access data of a non-existent node. Also, don't confuse 'finding length' with 'accessing by index'. Both require traversal and are O(n). Arrays store length separately, linked lists don't."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <h3 className="text-base md:text-xl font-bold text-red-600 mb-3 md:mb-4">Don't Get Lost! Common Traps</h3>
                <div className="bg-red-50 border-2 border-red-300 p-3 md:p-4 rounded transform rotate-1">
                    <span className="text-xl md:text-2xl mr-2">❌</span>
                    <span className="font-bold text-xs md:text-sm">Trap:</span> Thinking Access is O(1).
                    <br className="hidden sm:block" /><span className="text-green-700 font-bold ml-4 md:ml-8 text-xs md:text-sm block sm:inline">✔ Truth:</span> You cannot jump to node 5. You must go 1 &rarr; 2 &rarr; 3 &rarr; 4 &rarr; 5.
                </div>
                <div className="bg-red-50 border-2 border-red-300 p-3 md:p-4 rounded transform -rotate-1">
                    <span className="text-xl md:text-2xl mr-2">❌</span>
                    <span className="font-bold text-xs md:text-sm">Trap:</span> The Null Pointer Crash.
                    <br className="hidden sm:block" /><span className="text-green-700 font-bold ml-4 md:ml-8 text-xs md:text-sm block sm:inline">✔ Truth:</span> Always check if <span className="font-mono">curr == NULL</span>. Accessing data of NULL is a crash!
                </div>
                <div className="bg-red-50 border-2 border-red-300 p-3 md:p-4 rounded transform rotate-1 mt-3 md:mt-4">
                    <span className="text-xl md:text-2xl mr-2">❌</span>
                    <span className="font-bold text-xs md:text-sm">Trap:</span> Memory Leaks.
                    <br className="hidden sm:block" /><span className="text-green-700 font-bold ml-4 md:ml-8 text-xs md:text-sm block sm:inline">✔ Truth:</span> Every <code className="bg-red-100 px-1 rounded font-mono text-[10px] md:text-sm">malloc</code> needs a <code className="bg-red-100 px-1 rounded font-mono text-[10px] md:text-sm">free</code>. Forgetting to free deleted nodes causes memory leaks.
                </div>
                <div className="border-t-4 border-gray-300 pt-4 md:pt-6 mt-4 md:mt-6">
                    <SketchCard title="The Linked List Quick Reference" className="bg-yellow-50">
                        <ul className="space-y-1.5 md:space-y-2 font-bold text-sm md:text-lg">
                            <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 shrink-0" size={16} /> <span className="text-xs md:text-base">No contiguous memory (Islands).</span></li>
                            <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 shrink-0" size={16} /> <span className="text-xs md:text-base">Access = O(n) (Scavenger Hunt).</span></li>
                            <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 shrink-0" size={16} /> <span className="text-xs md:text-base">Insert/Delete at Head = O(1).</span></li>
                            <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 shrink-0" size={16} /> <span className="text-xs md:text-base">Space = O(n) + Pointers.</span></li>
                            <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 shrink-0" size={16} /> <span className="text-xs md:text-base">Last node points to NULL (except circular).</span></li>
                        </ul>
                    </SketchCard>
                </div>
            </div>
        ),
        mcqs: [
            { id: 4010, question: "What happens if you access node->data when node is NULL?", options: ["Returns 0", "Segmentation fault (crash)", "Returns NULL"], correctIndex: 1, explanation: "Accessing memory address 0 (NULL) causes a crash. Always check for NULL first." },
            { id: 4011, question: "Before deleting a node, what must you do first?", options: ["Free the memory", "Update the previous node's pointer", "Check if it's NULL"], correctIndex: 1, explanation: "Update pointers BEFORE freeing, otherwise you lose the connection to the rest of the list." },
            { id: 4012, question: "What should you check before traversing a linked list?", options: ["If head is not NULL", "If list is sorted", "If list has even number of nodes"], correctIndex: 0, explanation: "Always check if head == NULL to handle empty lists gracefully." },
            { id: 4013, question: "What causes a memory leak in linked lists?", options: ["Accessing NULL", "Forgetting to free deleted nodes", "Using O(n) operations"], correctIndex: 1, explanation: "Every malloc needs a free. Forgetting to free causes memory leaks." },
            { id: 4014, question: "What is the time complexity of finding the length of a linked list?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "You must traverse from head to NULL, counting nodes. No way to know length without visiting every node." },
            { id: 4015, question: "In a linked list, what does the last node point to?", options: ["Head", "NULL", "First node"], correctIndex: 1, explanation: "NULL marks the end of the list (except in circular lists)." },
            { id: 4016, question: "What is the space complexity of a linked list with n nodes?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "Space grows linearly with n nodes, plus pointer overhead." },
            { id: 4017, question: "Which operation is fastest in a linked list?", options: ["Access by index", "Insert at head", "Search for value"], correctIndex: 1, explanation: "Insert at head is O(1) — just update two pointers. Access and search are O(n)." }
        ]
    }
];

// Merge Romanized Telugu translations
module4Data.forEach(section => {
    if (module4Telugu[section.id]) {
        (section as any).telugu = module4Telugu[section.id];
    }
});
