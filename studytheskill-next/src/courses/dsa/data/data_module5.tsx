import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    StackConcept,
    StackPlayground,
    StringReverser,
    BalancedParentheses,
    StackImplComparison
} from '../components/StackVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import { StackSVGVisualization } from '../svg/StackSVGVisualization';

const MODULE_NAME = "Module 5: Stacks";

export const module5Data: ContentSection[] = [
    {
        id: '501',
        module: MODULE_NAME,
        title: 'Introduction to Stacks (The Books on a Desk)',
        shortTitle: '1. Intro & Terms',
        type: SectionType.INTRO,
        slug: 'intro-to-stacks',
        definition: "A stack is a linear data structure that follows the Last In, First Out (LIFO) principle. Think of it like a stack of books on a desk — you can only add or remove books from the very top.",
        why: "Stacks are incredibly useful for tracking state or reversing order. Any time you need to go back to exactly where you just came from (like hitting the 'Back' button in a browser, or 'Undo' in a text editor), you are using a stack.",
        example: "Imagine a stack of heavy textbooks. When you finish reading a new book, you place it on top of the pile. When you need a book to read, you take the one on top. You never take a book from the bottom because the pile would collapse!",
        story: `Let's understand the core rules.

**The Stack of Books Analogy**
Imagine a heavy pile of books on your desk.
1. The books are stacked one on top of the other.
2. If you want to add a new book to the pile, it has to go on the very top.
3. If you want to read a book, you have to take the one on the very top.
4. You cannot access the book at the bottom without first removing all the books resting on top of it.

This is exactly how a Stack works in computer science.

**Core Principle: LIFO**
LIFO stands for **L**ast **I**n, **F**irst **O**ut.
The book you placed on the pile *last* will be the *first* one you take off.

**Essential Terminology**
- **Top:** A pointer (or tracker) that always points to the highest item in the stack. It's like your eyes looking at the top book.
- **Push:** The action of adding a new item to the Top of the stack (placing a new book).
- **Pop:** The action of removing the item from the Top of the stack (taking a book off).
- **Peek:** Looking at what the Top item is, without actually removing it.`,
        revisionHook: "Stack = LIFO (Last In, First Out). The Stack of Books. Push = Add, Pop = Remove.",
        belAngle: {
            questionStyle: "What principle does a stack follow, and what does it mean?",
            answer: "A stack follows the LIFO principle (Last In, First Out). It means the most recently added item is the first one to be removed, like taking the top book from a pile.",
            confusion: "Don't confuse LIFO with FIFO (First In, First Out). FIFO is for Queues (like a line at a store). A stack is always LIFO."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-base sm:text-lg md:text-xl">
                    Think of a stack of <Highlight>Heavy Books</Highlight>.
                </p>

                <SketchCard title="Stack Data Structure Visualization">
                    <StackSVGVisualization />
                </SketchCard>

                <SketchCard title="Interactive Book Stack">
                    <StackConcept />
                </SketchCard>

                <SketchCard title="The Rules of the Desk">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="text-center bg-white p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <div className="text-3xl sm:text-4xl mb-2">📚</div>
                            <p className="font-bold text-sm sm:text-base">Take (POP)</p>
                            <p className="text-[10px] sm:text-xs md:text-sm mt-1">You can only take the <span className="text-red-600 font-bold">TOP</span> book.</p>
                        </div>
                        <div className="text-center bg-white p-3 border-2 border-black rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <div className="text-3xl sm:text-4xl mb-2">⬇️</div>
                            <p className="font-bold text-sm sm:text-base">Place (PUSH)</p>
                            <p className="text-[10px] sm:text-xs md:text-sm mt-1">You can only place a book on the <span className="text-blue-600 font-bold">TOP</span>.</p>
                        </div>
                    </div>
                </SketchCard>

                <div className="bg-yellow-50 p-3 sm:p-4 rounded border-l-4 border-yellow-400 shadow-sm">
                    <h3 className="font-bold text-base sm:text-lg md:text-xl mb-1">Core Principle: LIFO</h3>
                    <p className="text-xs sm:text-sm md:text-base"><strong>L</strong>ast <strong>I</strong>n, <strong>F</strong>irst <strong>O</strong>ut. The last book you place is the first one you read.</p>
                </div>

                <div className="border-t-2 border-dashed border-gray-300 pt-4 sm:pt-6">
                    <h3 className="font-bold text-base sm:text-lg md:text-xl mb-3 sm:mb-4">Stack Terminology</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                        <div className="p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-blue-600 mb-1 text-xs sm:text-sm">TOP</h4>
                            <p className="text-[10px] sm:text-xs">Your Eyes. Points to highest book.</p>
                        </div>
                        <div className="p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-green-600 mb-1 text-xs sm:text-sm">PUSH</h4>
                            <p className="text-[10px] sm:text-xs">Placing a book (Top ↑).</p>
                        </div>
                        <div className="p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-red-600 mb-1 text-xs sm:text-sm">POP</h4>
                            <p className="text-[10px] sm:text-xs">Removing top book (Top ↓).</p>
                        </div>
                        <div className="p-3 border-2 border-black bg-white rounded shadow-sm hover:-translate-y-1 transition-transform">
                            <h4 className="font-bold text-purple-600 mb-1 text-xs sm:text-sm">PEEK</h4>
                            <p className="text-[10px] sm:text-xs">Looking at it without touching.</p>
                        </div>
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 501, question: "Stack follows which principle?", options: ["FIFO (First In First Out)", "LIFO (Last In First Out)", "Random Access"], correctIndex: 1, explanation: "The last item added is the first one removed." },
            { id: 502, question: "Stack insertion happens at?", options: ["Bottom", "Middle", "Top"], correctIndex: 2, explanation: "Operations are restricted to the Top end." },
            { id: 503, question: "Which pointer indicates top of stack?", options: ["HEAD", "TOP", "FRONT"], correctIndex: 1, explanation: "TOP tracks the current insertion point." },
            { id: 504, question: "Peek operation returns?", options: ["Bottom element", "Top element without removal", "Top element and removes it"], correctIndex: 1, explanation: "Peek is just viewing, not modifying." }
        ]
    },
    {
        id: '502',
        module: MODULE_NAME,
        title: 'Operations & Error States',
        shortTitle: '2. Operations',
        type: SectionType.VISUALIZATION,
        slug: 'stack-operations-and-errors',
        definition: "Stack operations revolve around manipulating the 'Top' pointer. Push adds an element and moves the pointer up. Pop removes the element and moves the pointer down. Two critical error states exist: Overflow (pushing when full) and Underflow (popping when empty).",
        why: "Understanding these errors is critical for writing safe code. A Stack Overflow error causes your entire program to crash (like infinite recursion). Underflow can cause undefined behavior or crashes if not handled gracefully.",
        example: "Overflow: Your desk has a ceiling directly above it. You keep piling books until you hit the ceiling. You try to force one more in, and the pile crashes. Underflow: You reach onto an empty desk to take a book, but grab nothing.",
        story: `**The Mechanics of Push and Pop**

**Pushing:**
To push a new item:
1. First, check if there is room. (Is it full?)
2. If there is room, move the \`Top\` pointer UP by one step.
3. Place the new item exactly where \`Top\` is pointing.

**Popping:**
To pop an item:
1. First, check if there are any items. (Is it empty?)
2. If it's not empty, grab the item at \`Top\`.
3. Move the \`Top\` pointer DOWN by one step.

**The Two Nightmare Scenarios**

**1. Stack Overflow 💥**
Imagine a bookshelf with a fixed height. You keep stacking books vertically until you hit the top shelf. What happens if you try to forcefully push one more book onto the pile? The pile collapses! 
In programming, if an array-based stack has a limit of 100 items, and you try to \`push()\` the 101st item, you generate a **Stack Overflow Error**. The most common cause of this in the wild is infinite recursion (a function calling itself forever until the computer's memory runs out).

**2. Stack Underflow 🕳️**
Imagine your desk has zero books on it. You reach out your hand to grab a book to read, and you get nothing. 
In programming, if you call \`pop()\` when the stack has 0 items, you generate a **Stack Underflow Error**. This means your logic is flawed — you are trying to remove something that doesn't exist.`,
        revisionHook: "Push = Top Up, Pop = Top Down. Overflow = Pushing to full. Underflow = Popping from empty.",
        belAngle: {
            questionStyle: "What causes a Stack Overflow error?",
            answer: "A Stack Overflow occurs when you try to push an element onto a stack that is already full. It exceeds its allocated memory limit.",
            confusion: "Don't confuse Overflow with Underflow. Overflow is too much data (pushing when full). Underflow is not enough data (popping when empty)."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base md:text-lg">Try pushing and popping to see the <span className="font-mono font-bold bg-gray-200 px-1 rounded">TOP</span> move.</p>

                <SketchCard title="Interactive Stack Visualizer">
                    <div className="bg-yellow-50 p-2 sm:p-3 text-center rounded border border-yellow-300 mb-3 sm:mb-4 text-xs sm:text-sm">
                        <strong>Challenge:</strong> Fill the stack to see an <strong className="text-red-700">Overflow</strong>, and empty it to see an <strong className="text-blue-700">Underflow</strong>!
                    </div>
                    <StackPlayground />
                </SketchCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                    <div className="bg-red-50 p-3 sm:p-4 border-2 border-red-300 rounded shadow-sm">
                        <h4 className="font-bold text-red-800 text-sm sm:text-base mb-2">Stack Overflow 💥</h4>
                        <p className="text-xs sm:text-sm">Happens when you try to PUSH into a <strong className="text-red-700">FULL</strong> stack.</p>
                        <p className="text-[10px] sm:text-xs text-gray-600 mt-2 border-t border-red-200 pt-2">Example: Infinite Recursion (Function calling itself forever eats all memory).</p>
                    </div>
                    <div className="bg-blue-50 p-3 sm:p-4 border-2 border-blue-300 rounded shadow-sm">
                        <h4 className="font-bold text-blue-800 text-sm sm:text-base mb-2">Stack Underflow 🕳️</h4>
                        <p className="text-xs sm:text-sm">Happens when you try to POP from an <strong className="text-blue-700">EMPTY</strong> stack.</p>
                        <p className="text-[10px] sm:text-xs text-gray-600 mt-2 border-t border-blue-200 pt-2">Example: Hitting "Undo" when you haven't done anything yet.</p>
                    </div>
                </div>

                <div className="mt-4 sm:mt-6">
                    <CodeSnippet
                        title="The Push Function"
                        code={`void push(int value) {
    if (full()) {
        printf("Can't fit any more books!");
        return;     // Stack Overflow
    }
    top++;           // Move looking up
    arr[top] = value; // Place the book
}`}
                    />
                </div>
            </div>
        ),
        mcqs: [
            { id: 505, question: "Push operation does what?", options: ["Removes element", "Adds element to top", "Sorts the stack"], correctIndex: 1, explanation: "Increments TOP and stores value." },
            { id: 506, question: "Pop removes element from?", options: ["Top", "Bottom", "Anywhere"], correctIndex: 0, explanation: "Always removes the most recently added item." },
            { id: 507, question: "Stack overflow occurs when?", options: ["Stack is empty", "Stack is full", "Stack is null"], correctIndex: 1, explanation: "No space left to push." },
            { id: 508, question: "Underflow means?", options: ["Popping from empty stack", "Pushing to full stack", "Variable mismatch"], correctIndex: 0, explanation: "Nothing to remove." }
        ]
    },
    {
        id: '503',
        module: MODULE_NAME,
        title: 'Implementation & Performance',
        shortTitle: '3. Under the Hood',
        type: SectionType.VISUALIZATION,
        slug: 'stack-implementation-performance',
        definition: "A Stack is an abstract concept (an interface) that can be built using either an Array or a Linked List under the hood. Both implementations provide O(1) time complexity for Push and Pop operations.",
        why: "Understanding implementation choices helps you optimize your applications. Arrays are faster for caching but have fixed sizes. Linked lists consume slightly more memory per node but can grow dynamically without resizing costs.",
        example: "Array Stack: A pill organizer box. Fixed number of slots. Fast to use, but when it's full, you need a new bigger box. Linked List Stack: A chain of paperclips. You can keep adding paperclips forever as long as you have more, but each paperclip has a bit of extra wire (memory overhead).",
        story: `**Two Ways to Build a Stack**

**1. The Array Approach**
You use an array to hold the elements and an integer variable called \`top\` to keep track of the index of the top element.
- **Pros:** Fast, simple, great cache locality (CPU loves contiguous memory).
- **Cons:** Fixed size. If you guess the maximum size wrong, you either waste memory or hit a Stack Overflow. (Dynamic arrays fix this but have occasional O(n) resizing costs).

**2. The Linked List Approach**
Every time you \`push\`, you create a new Node and make it point to the old 'top'. Now this new Node is the \`top\`.
- **Pros:** Dynamic size. It can grow as long as your computer has RAM. You will never get a Stack Overflow (unless your whole computer runs out of memory).
- **Cons:** Extra memory needed for the pointers. Memory is scattered, so cache performance is slightly worse than arrays.

**Performance (Time Complexity)**
No matter which way you build it, Stacks are incredibly fast for what they do.
- **Push**: O(1) Constant Time. (Just put it on top).
- **Pop**: O(1) Constant Time. (Just take the top off).
- **Search**: O(n) Linear Time. (You have to pop off everything to find something at the bottom — stacks are terrible at searching!)`,
        revisionHook: "Push/Pop are always O(1). Build with an Array (fast, fixed) or Linked List (dynamic, pointer overhead).",
        belAngle: {
            questionStyle: "What is the time complexity of pushing an element onto a stack, and why?",
            answer: "O(1) because you always insert exactly at the top pointer location. You do not need to shift any existing elements.",
            confusion: "Don't confuse Stack operations with general Array insertion. While inserting in the middle of an array is O(n), pushing to the end/top is O(1)."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base md:text-lg">You can build a stack using <strong className="text-blue-600 bg-blue-50 px-1 rounded">Arrays</strong> or <strong className="text-green-600 bg-green-50 px-1 rounded">Linked Lists</strong>.</p>

                <SketchCard title="Comparing Implementations">
                    <StackImplComparison />
                </SketchCard>

                <div className="border-t-2 border-dashed border-gray-300 pt-4 sm:pt-6">
                    <h3 className="font-bold text-base sm:text-lg md:text-xl mb-3 sm:mb-4">Time Complexity Report</h3>
                    <div className="overflow-x-auto -mx-2 md:mx-0">
                        <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[280px] md:min-w-0">
                            <thead>
                                <tr className="bg-black text-white text-xs sm:text-sm">
                                    <th className="p-2 sm:p-3">Action</th>
                                    <th className="p-2 sm:p-3">Speed</th>
                                    <th className="p-2 sm:p-3 hidden sm:table-cell">Analogy</th>
                                </tr>
                            </thead>
                            <tbody className="text-xs sm:text-sm">
                                <tr className="border-b border-gray-300">
                                    <td className="p-2 sm:p-3 font-bold">Push / Pop</td>
                                    <td className="p-2 sm:p-3 text-green-600 font-bold text-sm sm:text-base">O(1)</td>
                                    <td className="p-2 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Putting or taking the top plate. Instant.</td>
                                </tr>
                                <tr>
                                    <td className="p-2 sm:p-3 font-bold">Search</td>
                                    <td className="p-2 sm:p-3 text-red-600 font-bold text-sm sm:text-base">O(n)</td>
                                    <td className="p-2 sm:p-3 hidden sm:table-cell text-left text-[10px] sm:text-xs text-gray-600">Must remove all n plates to find the bottom one.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 509, question: "Which implementation avoids fixed size overflow?", options: ["Array Stack", "Linked List Stack"], correctIndex: 1, explanation: "Linked Lists grow dynamically." },
            { id: 510, question: "Array stack disadvantage?", options: ["Slow speed", "Fixed size", "Complex logic"], correctIndex: 1, explanation: "You must define size upfront (static)." },
            { id: 511, question: "Time complexity of push?", options: ["O(n)", "O(1)", "O(log n)"], correctIndex: 1, explanation: "Constant time operation." }
        ]
    },
    {
        id: '504',
        module: MODULE_NAME,
        title: 'Real World Applications',
        shortTitle: '4. Applications',
        type: SectionType.VISUALIZATION,
        slug: 'stack-applications',
        definition: "Stacks are heavily used in real software for state tracking, syntax parsing, expression evaluation, and any scenario where the most recent action needs to be addressed first.",
        why: "By mastering stacks, you can solve complex parsing problems, handle syntax verification in compilers, process function calls efficiently, and build common system features like undo/redo logic.",
        example: "Your browser's Back button. When you visit Google, then YouTube, then Twitter. Twitter is on top. You hit Back, you pop Twitter off, and you are back at YouTube.",
        story: `Let's look at three powerful ways you use stacks every day without realizing it.

**1. The Undo Button (Ctrl+Z)**
Every time you type a word or draw a line, the software PUSHES that action onto a stack. When you hit "Undo", the software POPS the most recent action off the stack and reverses it. That's why Undo naturally goes backward through time!

**2. Reversing Sequence (String Reversal)**
Because of the LIFO property, if you push things into a stack in order: A, B, C; when you pop them out, they come out in reverse: C, B, A. This is the easiest way to reverse a string or any sequence of data.

**3. Balanced Parentheses (Compilers)**
When you write code like \`{()[]}\`, how does the computer know you didn't miss a closing bracket?
It uses a stack! 
- Every time it sees an opening bracket \`(\`, \`{\`, \`[\`, it PUSHES it.
- Every time it sees a closing bracket \`)\`, \`}\`, \`]\`, it POPS the top of the stack and checks if they match.
If the stack is empty at the end, your syntax is perfect. If not, you get a Syntax Error!`,
        revisionHook: "Undo functionality, String reversal, and Parentheses balancing all depend on the Stack's LIFO property.",
        belAngle: {
            questionStyle: "How does an 'Undo' feature in a text editor use a stack?",
            answer: "It pushes every action (like typing a letter or deleting a word) onto a stack. When you hit Undo, it pops the most recent action from the top of the stack and reverses it.",
            confusion: "Don't think Undo uses an array where you search for the action. It's strictly sequential regression, making a stack the perfect O(1) tool."
        },
        content: (
            <div className="space-y-6 sm:space-y-8">
                <SketchCard title="Everyday Uses">
                    <div className="space-y-2">
                        <h4 className="font-bold text-base sm:text-lg md:text-xl text-blue-600 flex items-center gap-2"><div className="text-xl sm:text-2xl">🔄</div> 1. The Undo Button (Ctrl+Z)</h4>
                        <p className="text-xs sm:text-sm text-gray-700 pl-7 sm:pl-8">Every action you take is Pushed. 'Undo' just Pops the last action. Perfect sequential regression.</p>
                    </div>
                </SketchCard>

                <SketchCard title="2. String Reversing">
                    <p className="mb-3 sm:mb-4 text-xs sm:text-sm text-gray-700">Because of LIFO, when you push characters and pop them out, they naturally come out backwards!</p>
                    <StringReverser />
                </SketchCard>

                <SketchCard title="3. Balanced Parentheses">
                    <p className="mb-3 sm:mb-4 text-xs sm:text-sm text-gray-700">How your code editor knows you missed a closing bracket. It pushes opening brackets, and pops them when it finds closing ones.</p>
                    <BalancedParentheses />
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 514, question: "Stack is used in?", options: ["Graph BFS", "Recursion", "Disk scheduling"], correctIndex: 1, explanation: "Recursion relies on the Call Stack." },
            { id: 515, question: "Reversing a string uses which property?", options: ["FIFO", "LIFO", "Sorting"], correctIndex: 1, explanation: "LIFO naturally reverses the order." },
            { id: 516, question: "Browser Back Button uses?", options: ["Queue", "Stack", "Tree"], correctIndex: 1, explanation: "Last page visited is the first one shown on Back." }
        ]
    },
    {
        id: '505',
        module: MODULE_NAME,
        title: 'Summary & Cheat Sheet',
        shortTitle: '5. Summary',
        type: SectionType.SUMMARY,
        slug: 'stack-summary',
        definition: "A stack is a fast, LIFO-ordered memory structure. It provides O(1) Push and Pop operations and is widely used for backtracking and syntax parsing.",
        why: "These are the key takeaways you need to memorize for technical interviews and coding exams.",
        example: "Cheat Sheet: LIFO rule, Top pointer, Push = O(1), Pop = O(1), Search = O(n), Errors = Overflow/Underflow.",
        story: `Let's review the critical concepts so you don't fall into common trap questions during interviews.

**The Golden Rules of Stacks**
1. **LIFO is life.** Last In, First Out. Never forget this.
2. **You are blind to the bottom.** You can only interact with the TOP item. Want the middle item? You have to pop everything above it first.
3. **Speed.** Push, Pop, and Peek should ALWAYS be O(1). If you wrote a stack where pushing takes O(n), you did it wrong.

**Common Traps**
- **Trap:** Searching a stack. Stacks are intentionally designed NOT to be searched. If your algorithm requires frequently checking if an item exists anywhere in the collection, a stack is the wrong data structure.
- **Trap:** Forgetting to update the top pointer. If you add an item in the array but forget to increment \`top\`, your stack is functionally broken.
- **Trap:** Not checking for Underflow. Calling \`pop()\` on an empty stack is a rookie mistake that causes crashes. Always check if the stack is empty first!`,
        revisionHook: "Keep the Cheat Sheet in mind: LIFO, Top pointer, Push O(1), Pop O(1), Handle Overflow/Underflow.",
        belAngle: {
            questionStyle: "Can you quickly search a Stack for a specific value?",
            answer: "No. Searching a stack is an O(n) operation because you can only access the Top element. You would have to pop all elements to find a value below the top.",
            confusion: "Don't assume a stack has the random-access O(1) benefits of an array, even if it is built on top of an array. The Stack interface restricts access to only the top element."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">

                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <h4 className="font-bold text-red-700 text-sm sm:text-base md:text-lg mb-2 flex items-center"><AlertTriangle className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Traps to Avoid!</h4>
                    <span className="font-bold text-xs sm:text-sm">Trap:</span> <span className="text-xs sm:text-sm">Thinking you can see the bottom of a stack easily.</span>
                    <br /><span className="text-green-700 font-bold mt-2 inline-block text-xs sm:text-sm">✔ Truth:</span> <span className="text-xs sm:text-sm">You are blind to everything except the Top. You must destroy (pop) to search.</span>
                </div>

                <SketchCard title="The Stack Cheat Sheet" className="bg-yellow-50">
                    <ul className="space-y-2 sm:space-y-3 font-bold text-sm sm:text-base md:text-lg pt-2 md:pt-4">
                        <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> Rule: LIFO (Last In First Out)</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> Push / Pop: O(1) Time</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> Search: O(n) Time</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> Track using `TOP` pointer</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 sm:mr-3 text-green-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" /> Use for: Undo, Recursion, Parsing.</li>
                    </ul>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 517, question: "What happens to TOP when you POP?", options: ["Increments", "Decrements", "Stays same"], correctIndex: 1, explanation: "Top goes down as items are removed." },
            { id: 518, question: "What happens to TOP when you PUSH?", options: ["Increments", "Decrements", "Stays same"], correctIndex: 0, explanation: "Top goes up as items are added." }
        ]
    }
];
