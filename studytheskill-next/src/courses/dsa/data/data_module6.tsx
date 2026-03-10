import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    QueueConcept,
    QueuePlayground,
    CircularQueuePlayground,
    QueueApplications,
    StackVsQueue
} from '../components/QueueVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';

const MODULE_NAME = "Module 6: Queues";

export const module6Data: ContentSection[] = [
    {
        id: '601',
        module: MODULE_NAME,
        title: 'Introduction to Queues (The Roller Coaster Line)',
        shortTitle: '1. Intro & Terms',
        type: SectionType.INTRO,
        slug: 'intro-to-queues',
        definition: "A Queue is a linear data structure that follows the First In, First Out (FIFO) principle. Think of it like a line for a roller coaster — the person who arrives first gets to ride first. No cutting!",
        why: "Queues are everywhere in computing. Your operating system uses queues to schedule CPU tasks, your printer uses a queue to manage print jobs, web servers use queues to handle incoming requests, and even your keyboard has a buffer queue. Whenever things must be processed in the exact order they arrive, a queue is the answer.",
        example: "Imagine a roller coaster line at an amusement park. People join at the BACK of the line (Rear). People get on the ride from the FRONT. If you arrive first, you ride first. If you arrive last, you wait the longest.",
        story: `Let's build this from the ground up.

**The Roller Coaster Line Analogy**
Picture a line at an amusement park. There is one rule that everyone follows: the person who arrived first gets on the ride first. No cutting, no exceptions.

**Core Principle: FIFO**
FIFO stands for **F**irst **I**n, **F**irst **O**ut.
The person who joined the line *first* will be the *first* one to leave it (by getting on the ride). This is the exact opposite of a Stack (which is LIFO).

**Essential Terminology**
- **Front:** A pointer that always points to the first person in line — the one who is about to get on the ride next. This is the deletion end.
- **Rear:** A pointer that always points to the last person who just joined the line. This is the insertion end.
- **Enqueue:** The action of a new person joining the line at the Rear (insertion).
- **Dequeue:** The action of the first person leaving the line from the Front (deletion).
- **Peek:** Looking at who is at the Front of the line without actually removing them.

**Stack vs Queue — The Key Difference**
- **Stack:** One end only (Top). LIFO. Like a pile of books.
- **Queue:** Two ends (Front and Rear). FIFO. Like a line of people.

In a stack, you add and remove from the same end. In a queue, you add at one end and remove from the other. This two-pointer system is what makes queues unique.`,
        revisionHook: "Queue = FIFO (First In, First Out). Enqueue at Rear, Dequeue from Front.",
        belAngle: {
            questionStyle: "What principle does a queue follow, and how does it differ from a stack?",
            answer: "A queue follows FIFO (First In, First Out). The first element added is the first one removed. A stack follows LIFO (Last In, First Out) — the opposite.",
            confusion: "Don't confuse FIFO with LIFO. FIFO = Queue (like a line at a store). LIFO = Stack (like a pile of plates). The key difference: Queue uses TWO ends (Front & Rear), Stack uses ONE end (Top)."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0 sm:px-0">
                <p className="text-base sm:text-lg md:text-xl">
                    Imagine a <Highlight>Line for a Roller Coaster</Highlight>.
                </p>

                <SketchCard title="The Golden Rule">
                    <div className="flex items-center justify-center gap-2 sm:gap-4 text-center">
                        <div>
                            <p className="text-2xl sm:text-4xl">🏃‍♂️</p>
                            <p className="text-[10px] sm:text-sm font-bold">Arrive First</p>
                        </div>
                        <ArrowRight className="text-gray-400 w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
                        <div>
                            <p className="text-2xl sm:text-4xl">🎢</p>
                            <p className="text-[10px] sm:text-sm font-bold">Ride First</p>
                        </div>
                    </div>
                    <p className="text-center mt-2 sm:mt-4 text-gray-600 text-[10px] sm:text-sm">No cutting in line!</p>
                </SketchCard>

                <SketchCard title="Interactive Queue">
                    <QueueConcept />
                </SketchCard>

                <div className="bg-yellow-50 p-2.5 sm:p-4 rounded border-l-4 border-yellow-400 shadow-sm">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-0.5 sm:mb-1">Core Principle: FIFO</h3>
                    <p className="text-[10px] sm:text-sm md:text-base"><strong>F</strong>irst <strong>I</strong>n, <strong>F</strong>irst <strong>O</strong>ut. The first person in line is the first person served.</p>
                </div>

                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Queue Terminology</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-red-600 mb-0.5 sm:mb-1 text-[10px] sm:text-sm">FRONT</h4>
                            <p className="text-[9px] sm:text-xs leading-tight">The Gatekeeper. Points to the next person to ride.</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-green-600 mb-0.5 sm:mb-1 text-[10px] sm:text-sm">REAR</h4>
                            <p className="text-[9px] sm:text-xs leading-tight">End of the line. Points to the last person who joined.</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-blue-600 mb-0.5 sm:mb-1 text-[10px] sm:text-sm">ENQUEUE</h4>
                            <p className="text-[9px] sm:text-xs leading-tight">Joining the line (Rear moves forward).</p>
                        </div>
                        <div className="p-2 sm:p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-purple-600 mb-0.5 sm:mb-1 text-[10px] sm:text-sm">DEQUEUE</h4>
                            <p className="text-[9px] sm:text-xs leading-tight">Getting on the ride (Front moves forward).</p>
                        </div>
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 601, question: "Queue follows which principle?", options: ["LIFO", "FIFO", "Random"], correctIndex: 1, explanation: "First person in line is served first." },
            { id: 602, question: "Insertion in queue happens at?", options: ["Front", "Rear", "Middle"], correctIndex: 1, explanation: "You join the back of the line." },
            { id: 603, question: "Which pointer is used for deletion?", options: ["Front", "Rear", "Top"], correctIndex: 0, explanation: "We remove from the Front." },
            { id: 604, question: "Enqueue means?", options: ["Deletion", "Insertion", "Sorting"], correctIndex: 1, explanation: "Adding to the queue." },
            { id: 623, question: "Keyboard buffer uses which structure?", options: ["Stack", "Queue", "Tree"], correctIndex: 1, explanation: "Keystrokes are processed in order." }
        ]
    },
    {
        id: '602',
        module: MODULE_NAME,
        title: 'Operations & Error States',
        shortTitle: '2. Operations',
        type: SectionType.VISUALIZATION,
        slug: 'queue-operations-and-errors',
        definition: "Queue operations revolve around two pointers: Front (for deletion) and Rear (for insertion). Enqueue adds an element at the Rear. Dequeue removes an element from the Front. Two critical error states exist: Overflow (enqueue when full) and Underflow (dequeue when empty).",
        why: "Understanding how Front and Rear pointers move is essential to implement a queue correctly. Just like stacks have Overflow and Underflow, queues have the same — and there is an additional trap called 'False Overflow' unique to array-based queues that trips up many students.",
        example: "Overflow: A roller coaster line hits maximum capacity. A bouncer says 'No more people allowed!' You try to enqueue but can't. Underflow: The ride operator looks at an empty line and asks 'Who am I letting on the ride? A ghost?' You try to dequeue but there's no one.",
        story: `**The Mechanics of Enqueue and Dequeue**

**Enqueuing (Adding to the line):**
1. First, check if the queue is full. (Is there room?)
2. If there is room, move the \`Rear\` pointer forward by one step.
3. Place the new item exactly where \`Rear\` is pointing.

**Dequeuing (Removing from the line):**
1. First, check if the queue is empty. (Is anyone in line?)
2. If it is not empty, grab the item at \`Front\`.
3. Move the \`Front\` pointer forward by one step.

**Notice:** Both pointers move in the SAME direction (forward). Rear chases ahead, Front follows behind. The space between them is your active queue.

**The Two Nightmare Scenarios**

**1. Queue Overflow 🚫**
Imagine a sold-out concert venue. The line stretches out the door, and the manager puts up a sign: "FULL — No More Entry." In code, when Rear reaches the maximum array size and you try to enqueue, you get a Queue Overflow error. The queue simply cannot hold any more items.

**2. Queue Underflow 👻**
Imagine a ride operator at an empty amusement park. There is literally no one in the line, but the operator tries to send the next person on the ride. There is no one to send! In code, when Front has no valid elements and you try to dequeue, you get a Queue Underflow error.

**Peek — The Safe Check**
Peek lets you look at the Front element without removing it. It's like the ride operator checking who is next in line without actually letting them on the ride yet. Time complexity: O(1).`,
        revisionHook: "Enqueue = Rear moves forward. Dequeue = Front moves forward. Overflow = Full queue. Underflow = Empty queue.",
        belAngle: {
            questionStyle: "What causes a Queue Underflow error?",
            answer: "A Queue Underflow occurs when you try to dequeue (remove) from an empty queue. There are no elements to remove.",
            confusion: "Don't confuse Overflow with Underflow. Overflow = too many items (enqueue when full). Underflow = no items (dequeue when empty). Same concept as in Stacks."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0">
                <p className="text-sm sm:text-base md:text-lg">Watch how <strong>Front</strong> chases <strong>Rear</strong>!</p>
                <div className="bg-blue-100 p-2 sm:p-3 text-center rounded border border-blue-300 mb-2 text-[10px] sm:text-sm">
                    <strong>Notice:</strong> When you Dequeue, the spot becomes "empty" but we can't easily reuse it in a simple array!
                </div>

                <SketchCard title="Interactive Queue Visualizer">
                    <div className="bg-yellow-50 p-2 sm:p-3 text-center rounded border border-yellow-300 mb-2 sm:mb-4 text-[10px] sm:text-sm">
                        <strong>Challenge:</strong> Fill the queue to see an <strong className="text-red-700">Overflow</strong>, and empty it to see an <strong className="text-blue-700">Underflow</strong>!
                    </div>
                    <QueuePlayground />
                </SketchCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 mt-3 sm:mt-6">
                    <div className="bg-red-50 p-2.5 sm:p-4 border-2 border-red-300 rounded shadow-sm">
                        <h4 className="font-bold text-red-800 text-xs sm:text-base mb-1.5 sm:mb-2">Queue Overflow 🚫</h4>
                        <p className="text-[10px] sm:text-sm">Happens when you try to <strong className="text-red-700">ENQUEUE</strong> but the line is full.</p>
                        <p className="text-[9px] sm:text-xs text-gray-600 mt-1.5 sm:mt-2 border-t border-red-200 pt-1.5 sm:pt-2">Bouncer says: "No more people allowed!"</p>
                    </div>
                    <div className="bg-blue-50 p-2.5 sm:p-4 border-2 border-blue-300 rounded shadow-sm">
                        <h4 className="font-bold text-blue-800 text-xs sm:text-base mb-1.5 sm:mb-2">Queue Underflow 👻</h4>
                        <p className="text-[10px] sm:text-sm">Happens when you try to <strong className="text-blue-700">DEQUEUE</strong> but no one is in line.</p>
                        <p className="text-[9px] sm:text-xs text-gray-600 mt-1.5 sm:mt-2 border-t border-blue-200 pt-1.5 sm:pt-2">Operator says: "Who am I letting on the ride? A ghost?"</p>
                    </div>
                </div>

                <div className="mt-3 sm:mt-6">
                    <CodeSnippet
                        title="Enqueue & Dequeue in C"
                        code={`void enqueue(int value) {
    if (rear == MAX - 1) {
        printf("Queue Overflow!");
        return;     // No space left
    }
    rear++;               // Move Rear forward
    queue[rear] = value;  // Place the person
}

int dequeue() {
    if (front > rear) {
        printf("Queue Underflow!");
        return -1;  // No one in line
    }
    int val = queue[front]; // Grab the front person
    front++;                // Move Front forward
    return val;
}`}
                    />
                </div>
            </div>
        ),
        mcqs: [
            { id: 605, question: "Dequeue removes element from?", options: ["Rear", "Front", "Center"], correctIndex: 1, explanation: "FIFO principle." },
            { id: 606, question: "Peek operation returns?", options: ["Rear element", "Front element", "Null"], correctIndex: 1, explanation: "It shows who is next in line." },
            { id: 607, question: "Queue overflow occurs when?", options: ["Queue is empty", "Rear reaches max size", "Front is -1"], correctIndex: 1, explanation: "No space at the end." },
            { id: 608, question: "Underflow condition is?", options: ["Queue is full", "Queue is empty", "Queue has 1 element"], correctIndex: 1, explanation: "Nothing to delete." },
            { id: 624, question: "Condition for empty queue (simple)?", options: ["Front == -1", "Front == 0", "Rear == 0"], correctIndex: 0, explanation: "Initial state." }
        ]
    },
    {
        id: '603',
        module: MODULE_NAME,
        title: 'Implementation & the "False Overflow" Problem',
        shortTitle: '3. Implementation',
        type: SectionType.CONCEPT,
        slug: 'queue-implementation',
        definition: "Queues can be implemented using arrays or linked lists. Array-based queues suffer from a unique problem called 'False Overflow' where the Rear pointer reaches the end even though there are empty slots at the front. The solution is the Circular Queue. The time complexity of all queue operations (Enqueue, Dequeue, Peek) is O(1), and space complexity is O(n).",
        why: "Understanding implementation reveals WHY circular queues were invented. If you implement a queue with a simple array and never solve the false overflow problem, you will waste massive amounts of memory in real applications. This is a classic interview topic.",
        example: "False Overflow: Imagine a bus with 5 seats. 5 people get on (Rear=4). Then 2 people get off from the front (Front=2). Now seats 0 and 1 are empty, but Rear is at the end, so you think the bus is full! Solution: wrap the Rear pointer around to the empty seats — that's a Circular Queue.",
        story: `**Two Ways to Build a Queue**

**1. The Array Approach**
You use an array to hold the elements and two integer variables — \`front\` and \`rear\` — to track the beginning and end of the queue.
- **Pros:** Fast, simple, great for fixed-size queues.
- **Cons:** Suffers from the "False Overflow" problem (below). Wasted space that is hard to reclaim.

**2. The Linked List Approach**
Every time you enqueue, you create a new Node and attach it at the Rear. Every time you dequeue, you remove the Node at the Front.
- **Pros:** Dynamic size. Never hits false overflow. Grows as long as your computer has RAM.
- **Cons:** Extra memory for pointers. Memory is scattered, hurting cache performance.

**The "False Overflow" Problem**
This is the biggest gotcha of array-based queues. Here's the scenario:
- You have a queue of size 5: \`[_, _, _, _, _]\`
- Enqueue 5 times: \`[A, B, C, D, E]\` (Rear = 4, full!)
- Dequeue 3 times: \`[_, _, _, D, E]\` (Front = 3)
- You want to enqueue 'F'. Rear is at 4 (the last index). The array says "I'm full!"
- But wait — positions 0, 1, 2 are empty! There IS space!

The array wastes those 3 empty slots. This is "False Overflow."

**The Fix: Circular Queue (using modulo arithmetic)**
Instead of moving Front and Rear linearly, we wrap them around using the modulo operator: \`rear = (rear + 1) % SIZE\`. When Rear reaches the end, it loops back to index 0.

**Time Complexity Report**
- **Enqueue:** O(1) — Just place at Rear and move the pointer. Instant.
- **Dequeue:** O(1) — Just take from Front and move the pointer. Instant.
- **Peek:** O(1) — Just look at Front. Instant.
- **Search:** O(n) — Must scan through the queue.

**Space Complexity:** O(n) — We need space for n elements in the queue.`,
        revisionHook: "Array queues waste space (False Overflow). Fix = Circular Queue (rear = (rear+1) % SIZE). All operations O(1).",
        belAngle: {
            questionStyle: "What is the 'False Overflow' problem and how is it solved?",
            answer: "False Overflow happens in linear array queues when the Rear reaches the end but there are empty slots at the beginning (from dequeue operations). It is solved by using a Circular Queue where pointers wrap around using modulo: (rear+1) % SIZE.",
            confusion: "Don't think the queue is actually full during false overflow. The array has empty spots — it's just that the linear implementation doesn't know how to reuse them. The circular queue solves this elegantly."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0">
                <p className="text-sm sm:text-base md:text-lg">Arrays act weird with Queues. Here's why.</p>

                <SketchCard title='The "False Overflow" Problem'>
                    <div className="border-2 border-black p-2.5 sm:p-4 bg-white rounded shadow-sm">
                        <h4 className="font-bold text-red-600 mb-1.5 sm:mb-2 text-xs sm:text-base">The Bus Analogy</h4>
                        <p className="text-[10px] sm:text-sm mb-2 sm:mb-3">Imagine a bus. 5 people get on (Rear at end). Then 2 get off (Front moves).</p>
                        <div className="flex gap-1 sm:gap-2 mb-2 sm:mb-3 flex-wrap">
                            <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gray-300 flex items-center justify-center text-xs sm:text-sm rounded shrink-0">❌</div>
                            <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gray-300 flex items-center justify-center text-xs sm:text-sm rounded shrink-0">❌</div>
                            <div className="w-7 h-7 sm:w-10 sm:h-10 bg-blue-200 flex items-center justify-center text-xs sm:text-sm rounded shrink-0">🧑</div>
                            <div className="w-7 h-7 sm:w-10 sm:h-10 bg-blue-200 flex items-center justify-center text-xs sm:text-sm rounded shrink-0">🧑</div>
                            <div className="w-7 h-7 sm:w-10 sm:h-10 bg-blue-200 flex items-center justify-center text-xs sm:text-sm rounded shrink-0">🧑</div>
                        </div>
                        <p className="text-[10px] sm:text-sm leading-snug">The first 2 seats are empty, but <strong>REAR</strong> is at the end. We cannot add new people even though there is space! <br /><strong className="text-green-700">Solution?</strong> Circular Queue.</p>
                    </div>
                </SketchCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                    <div className="border-2 border-red-300 p-2.5 sm:p-4 rounded text-center bg-red-50">
                        <h4 className="font-bold text-red-700 text-xs sm:text-base">Array Queue</h4>
                        <p className="text-[9px] sm:text-xs mt-1 sm:mt-2">Fixed size. Can waste space. "Sorry, false alarm."</p>
                    </div>
                    <div className="border-2 border-green-300 p-2.5 sm:p-4 rounded text-center bg-green-50">
                        <h4 className="font-bold text-green-700 text-xs sm:text-base">Linked List Queue</h4>
                        <p className="text-[9px] sm:text-xs mt-1 sm:mt-2">Dynamic size. No false overflow. "Room for everyone."</p>
                    </div>
                </div>

                <CodeSnippet
                    title="Circular Queue — Modulo Arithmetic"
                    code={`// The magic of wrapping around!
void enqueue(int value) {
    if ((rear + 1) % SIZE == front) {
        printf("Queue Full!");  // Actually full this time
    } else {
        rear = (rear + 1) % SIZE;  // Loop back to 0
        queue[rear] = value;
    }
}

int dequeue() {
    if (front == -1) {
        printf("Queue Empty!");
        return -1;
    }
    int val = queue[front];
    front = (front + 1) % SIZE;  // Front also wraps
    return val;
}`}
                />

                <div className="border-t-2 border-dashed border-gray-300 pt-3 sm:pt-6">
                    <h3 className="font-bold text-sm sm:text-lg md:text-xl mb-2 sm:mb-4">Time & Space Complexity</h3>
                    <div className="overflow-x-auto -mx-1 sm:mx-0">
                        <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[260px]">
                            <thead>
                                <tr className="bg-black text-white text-[10px] sm:text-sm">
                                    <th className="p-1.5 sm:p-3">Action</th>
                                    <th className="p-1.5 sm:p-3">Speed</th>
                                    <th className="p-1.5 sm:p-3 hidden sm:table-cell">Analogy</th>
                                </tr>
                            </thead>
                            <tbody className="text-[10px] sm:text-sm">
                                <tr className="border-b border-gray-300">
                                    <td className="p-1.5 sm:p-3 font-bold">Enqueue</td>
                                    <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(1)</td>
                                    <td className="p-1.5 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Joining the back of the line. Instant.</td>
                                </tr>
                                <tr className="border-b border-gray-300">
                                    <td className="p-1.5 sm:p-3 font-bold">Dequeue</td>
                                    <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(1)</td>
                                    <td className="p-1.5 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Leaving from the front. Instant.</td>
                                </tr>
                                <tr className="border-b border-gray-300">
                                    <td className="p-1.5 sm:p-3 font-bold">Peek</td>
                                    <td className="p-1.5 sm:p-3 text-green-600 font-bold text-xs sm:text-base">O(1)</td>
                                    <td className="p-1.5 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Checking who is next.</td>
                                </tr>
                                <tr>
                                    <td className="p-1.5 sm:p-3 font-bold">Search</td>
                                    <td className="p-1.5 sm:p-3 text-red-600 font-bold text-xs sm:text-base">O(n)</td>
                                    <td className="p-1.5 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Must check everyone in line.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="bg-white p-2.5 sm:p-4 border-2 border-black rounded mt-3 sm:mt-4">
                        <p className="text-[10px] sm:text-sm"><strong>Space Complexity:</strong> <Highlight>O(n)</Highlight> — We need space for <strong>n</strong> people in the line.</p>
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 609, question: "Which implementation avoids false overflow?", options: ["Linear Array", "Linked List"], correctIndex: 1, explanation: "Nodes are created dynamically." },
            { id: 610, question: "Array queue disadvantage?", options: ["Complex code", "Fixed Size & Wasted Space", "Slow access"], correctIndex: 1, explanation: "Linear array queues waste deleted space." },
            { id: 611, question: "Time complexity of enqueue?", options: ["O(n)", "O(1)", "O(log n)"], correctIndex: 1, explanation: "No looping required." },
            { id: 612, question: "Queue operations take constant time?", options: ["Yes", "No"], correctIndex: 0, explanation: "Enqueue, Dequeue, and Peek are all O(1)." },
            { id: 613, question: "Space complexity of queue with n elements?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "Proportional to number of items." }
        ]
    },
    {
        id: '604',
        module: MODULE_NAME,
        title: 'Types of Queues & Circular Queue',
        shortTitle: '4. Types & Circular',
        type: SectionType.VISUALIZATION,
        slug: 'types-of-queues',
        definition: "There are four main types of queues: Simple Queue (basic FIFO), Circular Queue (wraps around to reuse space), Priority Queue (elements are processed by importance, not arrival order), and Deque (Double Ended Queue — insert/delete from both ends).",
        why: "Different problems need different queue behaviors. CPU scheduling uses priority queues (important tasks first). Circular buffers power audio/video streaming. Deques are used in algorithms like sliding window problems. Knowing which type to pick is a fundamental design skill.",
        example: "Simple Queue: A grocery store checkout line. Circular Queue: A lazy susan at a restaurant — food goes around and around, no wasted space. Priority Queue: An ER waiting room — a heart attack patient (high priority) is seen before someone with a cold, even if the cold patient arrived first. Deque: A deck of cards where you can draw from the top or the bottom.",
        story: `**The Four Types of Queues**

**1. Simple Queue (Linear Queue)**
The basic queue we've been studying. Follow FIFO strictly. The problem: once Rear reaches the end of the array, even if there are empty spots at the front, you can't enqueue. This leads to the "False Overflow" we discussed.

**2. Circular Queue (The Lazy Susan)**
Connects the end of the array back to the beginning using modulo arithmetic: \`rear = (rear + 1) % SIZE\`. This eliminates wasted space entirely.
- Think of a lazy susan (rotating tray) at a restaurant. The plates go around and around in a circle. When one plate is taken from one side, it can be refilled from the other side.
- **Full condition:** \`(rear + 1) % SIZE == front\`
- **Empty condition:** \`front == -1\`

**3. Priority Queue (The VIP Line)**
Not strictly FIFO! Elements are assigned a priority, and the highest-priority element is dequeued first, regardless of when it arrived.
- Think of an ER waiting room: a heart attack patient jumps ahead of a cough patient.
- **Implementation:** Can use arrays, linked lists, or heaps (heap is the most efficient — O(log n) for insert and delete).

**4. Deque (Double Ended Queue)**
Allows insertion and deletion from BOTH ends — front and rear.
- It is a generalized version: it can act as both a stack AND a queue depending on which end you use.
- Two subtypes:
  - **Input Restricted:** Insert at one end, delete from both.
  - **Output Restricted:** Delete from one end, insert from both.`,
        revisionHook: "Simple = FIFO, wastes space. Circular = FIFO, no waste. Priority = by importance. Deque = both ends.",
        belAngle: {
            questionStyle: "What advantage does a Circular Queue have over a Simple Queue?",
            answer: "A Circular Queue reuses empty slots left behind by dequeue operations by wrapping the Rear pointer back to the beginning using modulo arithmetic. A Simple Queue wastes those slots.",
            confusion: "Don't think Circular Queue changes the FIFO principle. It's still FIFO — it just manages memory better. The 'circular' part is about pointer management, not about changing the order of processing."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
                    <div className="p-2.5 sm:p-3 border-2 border-black bg-white shadow-sm rounded hover:-translate-y-1 transition-transform">
                        <h4 className="font-bold text-xs sm:text-base md:text-lg">1. Simple Queue</h4>
                        <p className="text-[9px] sm:text-xs mt-0.5 sm:mt-1">The basic line. Can waste space.</p>
                    </div>
                    <div className="p-2.5 sm:p-3 border-2 border-black bg-purple-50 shadow-sm rounded hover:-translate-y-1 transition-transform">
                        <h4 className="font-bold text-xs sm:text-base md:text-lg">2. Circular Queue (The Loop)</h4>
                        <p className="text-[9px] sm:text-xs mt-0.5 sm:mt-1">The line wraps around in a circle. No space wasted.</p>
                    </div>
                    <div className="p-2.5 sm:p-3 border-2 border-black bg-yellow-50 shadow-sm rounded hover:-translate-y-1 transition-transform">
                        <h4 className="font-bold text-xs sm:text-base md:text-lg">3. Priority Queue (The VIP)</h4>
                        <p className="text-[9px] sm:text-xs mt-0.5 sm:mt-1">Important people cut the line! (Sorted by priority).</p>
                    </div>
                    <div className="p-2.5 sm:p-3 border-2 border-black bg-blue-50 shadow-sm rounded hover:-translate-y-1 transition-transform">
                        <h4 className="font-bold text-xs sm:text-base md:text-lg">4. Deque (Double Ended)</h4>
                        <p className="text-[9px] sm:text-xs mt-0.5 sm:mt-1">Join or leave from BOTH ends.</p>
                    </div>
                </div>

                <SketchCard title="Interactive Circular Queue — The Lazy Susan">
                    <p className="mb-2 sm:mb-4 text-[10px] sm:text-sm text-gray-700">Watch how the pointers wrap around when they reach the end!</p>
                    <CircularQueuePlayground />
                </SketchCard>

                <CodeSnippet
                    title="Priority Queue — Conceptual Insert"
                    code={`// Priority Queue: Higher number = higher priority
// Unlike regular queue, we INSERT in sorted order
void priorityEnqueue(int value, int priority) {
    // Find the right position based on priority
    // Shift elements if needed
    // Place the new element
    
    // Dequeue still takes from Front — O(1)
    // But Enqueue may need to search — O(n) for array
    // Using a Heap makes both O(log n)!
}`}
                />
            </div>
        ),
        mcqs: [
            { id: 614, question: "Which queue avoids space wastage?", options: ["Simple Queue", "Circular Queue"], correctIndex: 1, explanation: "It wraps around." },
            { id: 615, question: "Priority queue deletes element based on?", options: ["Arrival Time", "Priority", "Size"], correctIndex: 1, explanation: "Highest priority goes first." },
            { id: 616, question: "Deque allows insertion at?", options: ["Rear only", "Front only", "Both ends"], correctIndex: 2, explanation: "Double Ended Queue." },
            { id: 617, question: "Circular queue advantage?", options: ["Faster", "Utilizes empty space", "More complex"], correctIndex: 1, explanation: "Reuses deleted spots." },
            { id: 618, question: "Circular queue connects which pointers?", options: ["Rear to Front", "Front to Rear"], correctIndex: 0, explanation: "End wraps to Beginning." }
        ]
    },
    {
        id: '605',
        module: MODULE_NAME,
        title: 'Real World Applications & Queue vs Stack',
        shortTitle: '5. Applications',
        type: SectionType.VISUALIZATION,
        slug: 'queue-applications',
        definition: "Queues are used extensively in operating systems (CPU scheduling, disk scheduling), networking (packet routing, message queues), printing (print spooling), and graph algorithms (BFS — Breadth First Search). The key difference between queues and stacks is that queues process items in arrival order (FIFO) while stacks process the most recent item first (LIFO).",
        why: "Knowing where queues are used in real systems helps you recognize when to apply them in your own code. The Queue vs Stack comparison is one of the most common interview questions and understanding it deeply will save you from many logic errors.",
        example: "Printer Queue: You, Bob, and Alice all hit 'Print' at the same time. The printer holds the jobs in a Queue and prints yours first (you clicked first), then Bob's, then Alice's. Music Playlist: 'Add to Queue' in Spotify plays songs in the order you added them.",
        story: `**Where Queues Power the Real World**

**1. The Printer Queue**
You, Bob, and Alice all hit "Print" at the same time. The printer can only print one document at a time. So it puts all three jobs in a Queue and processes them in order: yours first (you clicked first), then Bob's, then Alice's. No one's document gets lost or skipped.

**2. Music Playlist**
When you click "Add to Queue" in Spotify, the song is enqueued at the Rear. Songs play in the order you added them — FIFO.

**3. CPU Task Scheduling**
Your computer runs dozens of programs at once. The OS puts each process in a queue and gives each a slice of CPU time in order. This is called Round Robin Scheduling (which uses a circular queue!).

**4. Breadth First Search (BFS)**
In graph traversal, BFS uses a queue to explore all neighbors of a node before moving deeper. This ensures you visit nodes level by level, which is why BFS is perfect for "shortest path" problems in unweighted graphs.

**Queue vs Stack — The Big Comparison**
| Feature | Stack | Queue |
|---------|-------|-------|
| Principle | LIFO | FIFO |
| Analogy | Pile of plates | Line of people |
| Ends used | One (Top) | Two (Front & Rear) |
| Insert | Push (at Top) | Enqueue (at Rear) |
| Delete | Pop (from Top) | Dequeue (from Front) |
| Use cases | Undo, Recursion, DFS | Scheduling, BFS, Buffers |`,
        revisionHook: "Queue: Printer, BFS, CPU scheduling. Stack: Undo, DFS, Recursion. FIFO vs LIFO.",
        belAngle: {
            questionStyle: "Why does BFS use a Queue and not a Stack?",
            answer: "BFS explores nodes level by level (neighbors first, then their neighbors). A Queue processes in FIFO order, which naturally gives this level-by-level traversal. A Stack would give depth-first (DFS) behavior instead.",
            confusion: "Don't confuse BFS with DFS. BFS = Queue (level-by-level). DFS = Stack (go deep first). This is a classic interview question."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0">
                <SketchCard title="Real World Queue Applications">
                    <div className="grid grid-cols-1 gap-2 sm:gap-4">
                        <div className="bg-gray-50 p-2.5 sm:p-4 rounded border border-gray-200">
                            <p className="text-xs sm:text-base"><strong>🖨️ The Printer Queue</strong></p>
                            <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm text-gray-700">You, Bob, and Alice hit "Print." Jobs are processed in arrival order.</p>
                        </div>
                        <div className="bg-purple-50 p-2.5 sm:p-4 rounded border border-purple-200">
                            <p className="text-xs sm:text-base"><strong>🎵 Music Playlist</strong></p>
                            <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm text-gray-700">"Add to Queue" in Spotify. Songs play in the order you added them.</p>
                        </div>
                        <div className="bg-green-50 p-2.5 sm:p-4 rounded border border-green-200">
                            <p className="text-xs sm:text-base"><strong>💻 CPU Scheduling</strong></p>
                            <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm text-gray-700">OS gives each process a time slice in order. Round Robin uses circular queue!</p>
                        </div>
                    </div>
                </SketchCard>

                <QueueApplications />

                <SketchCard title="Queue vs Stack — Side by Side">
                    <StackVsQueue />
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center mt-3 sm:mt-4">
                        <div className="bg-red-100 p-1.5 sm:p-3 rounded text-center text-[10px] sm:text-sm font-bold">Stack = LIFO (Plates)</div>
                        <div className="bg-blue-100 p-1.5 sm:p-3 rounded text-center text-[10px] sm:text-sm font-bold">Queue = FIFO (Line)</div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 619, question: "BFS uses which data structure?", options: ["Stack", "Queue", "Tree"], correctIndex: 1, explanation: "Breadth First Search explores neighbor by neighbor." },
            { id: 620, question: "Printer queue follows which principle?", options: ["LIFO", "FIFO"], correctIndex: 1, explanation: "First print command is printed first." },
            { id: 621, question: "Which follows FIFO?", options: ["Stack", "Queue"], correctIndex: 1, explanation: "Queue is FIFO." },
            { id: 622, question: "Which uses one end for insertion & deletion?", options: ["Queue", "Stack"], correctIndex: 1, explanation: "Stack uses TOP only." }
        ]
    },
    {
        id: '606',
        module: MODULE_NAME,
        title: 'Summary, Pitfalls & Cheat Sheet',
        shortTitle: '6. Summary',
        type: SectionType.SUMMARY,
        slug: 'queue-summary',
        definition: "Queues are fast, FIFO-ordered data structures with O(1) Enqueue and Dequeue operations. Use array-backed circular queues for fixed-size scenarios and linked list queues for dynamic scenarios. Four types exist: Simple, Circular, Priority, and Deque.",
        why: "These are the key takeaways you need for technical interviews and coding exams. Memorize the pitfalls — these are exactly how exam questions try to trick you.",
        example: "Cheat Sheet: FIFO, Front/Rear pointers, Enqueue O(1), Dequeue O(1), Circular Queue avoids waste, Priority Queue = by importance.",
        story: `**The Golden Rules of Queues**
1. **FIFO is the law.** First In, First Out. The person who arrives first leaves first.
2. **Two pointers, two ends.** Front for removal, Rear for insertion. Unlike stacks that use one end.
3. **Speed.** Enqueue, Dequeue, and Peek should ALWAYS be O(1). If your queue operation is O(n), something is wrong.

**Common Traps (Don't Get Tricked!)**
- **Trap:** Trying to Dequeue from the Rear. You MUST leave from the Front! Rear is only for joining.
- **Trap:** Confusing FIFO with LIFO. FIFO = Queue. LIFO = Stack. If you mix these up in an interview, it's over.
- **Trap:** Assuming a linear array queue can keep working forever. Front keeps moving forward, leaving wasted space behind. After several enqueue/dequeue cycles, you hit "False Overflow" — the array looks full but isn't. Use a Circular Queue!
- **Trap:** Forgetting to check for Underflow. Calling dequeue on an empty queue is a crash waiting to happen. Always check first!

**Interview Quick Tips:**
- When someone says "process in order" → think Queue.
- When someone says "undo" or "backtrack" → think Stack.
- BFS = Queue. DFS = Stack. This one question has appeared in thousands of exams.`,
        revisionHook: "FIFO. Front & Rear. Enqueue O(1). Dequeue O(1). Circular Queue fixes false overflow.",
        belAngle: {
            questionStyle: "What is the biggest pitfall of using a linear array-based queue?",
            answer: "False Overflow — when the Rear pointer reaches the end of the array even though the Front has moved forward, leaving empty slots that can't be reused. The fix is to use a Circular Queue with modulo arithmetic.",
            confusion: "Don't assume all queues waste space. Only linear array queues have this problem. Linked list queues and circular array queues handle it gracefully."
        },
        content: (
            <div className="space-y-3 sm:space-y-4 md:space-y-6 px-0">

                <div className="bg-red-50 border-2 border-red-300 p-2.5 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <h4 className="font-bold text-red-700 text-xs sm:text-base md:text-lg mb-1.5 sm:mb-2 flex items-center"><AlertTriangle className="mr-1.5 sm:mr-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> Traps to Avoid!</h4>
                    <div className="space-y-1.5 sm:space-y-2">
                        <div>
                            <span className="text-xl sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                            <span className="font-bold text-[10px] sm:text-sm">Trap:</span> <span className="text-[10px] sm:text-sm">Trying to Dequeue from the Rear.</span>
                            <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm">✔ Truth:</span> <span className="text-[10px] sm:text-sm">That's illegal! You must leave from the Front.</span>
                        </div>
                        <div>
                            <span className="text-xl sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                            <span className="font-bold text-[10px] sm:text-sm">Trap:</span> <span className="text-[10px] sm:text-sm">Linear array queues work forever.</span>
                            <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm">✔ Truth:</span> <span className="text-[10px] sm:text-sm">They hit False Overflow. Use Circular Queue!</span>
                        </div>
                        <div>
                            <span className="text-xl sm:text-2xl mr-1.5 sm:mr-2">❌</span>
                            <span className="font-bold text-[10px] sm:text-sm">Trap:</span> <span className="text-[10px] sm:text-sm">Confusing FIFO with LIFO.</span>
                            <br /><span className="text-green-700 font-bold ml-5 sm:ml-8 text-[10px] sm:text-sm">✔ Truth:</span> <span className="text-[10px] sm:text-sm">Queue = FIFO. Stack = LIFO. Different structures!</span>
                        </div>
                    </div>
                </div>

                <SketchCard title="The Queue Cheat Sheet" className="bg-yellow-50">
                    <ul className="space-y-1.5 sm:space-y-3 font-bold text-xs sm:text-base md:text-lg pt-1 sm:pt-2 md:pt-4">
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> FIFO: First In, First Out</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> Enqueue @ Rear — O(1)</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> Dequeue @ Front — O(1)</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> Use Circular Queue to save space</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> BFS = Queue. DFS = Stack.</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 w-4 h-4 sm:w-6 sm:h-6 flex-shrink-0" /> Space Complexity: O(n)</li>
                    </ul>
                </SketchCard>
            </div>
        ),
        mcqs: []
    }
];
