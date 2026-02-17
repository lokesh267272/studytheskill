import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    LoopVisualizer,
    SpeedComparison,
    SearchVisualizer,
    ComplexityGraph,
    RecursionVisualizer,
    NestedLoopVisualizer
} from '../components/Visualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';


const MODULE_NAME = "Module 1: Time & Space Complexity";

export const module1Data: ContentSection[] = [
    {
        id: '1',
        module: MODULE_NAME,
        title: 'Why Do We Need Time & Space Complexity?',
        shortTitle: '1. Why?',
        type: SectionType.INTRO,
        slug: 'why-complexity',
        definition: "Time Complexity is a theoretical concept that quantifies the amount of time an algorithm takes to run as a function of the length of the string representing the input. Simply put, it's a 'Ruler' we use to measure steps, not seconds.",
        why: "If you build a feature for 10 users, speed doesn't matter. But if you build for 10 million users, a slow algorithm can crash your entire system and cost your company millions.",
        example: "Imagine finding a name in a phone book. You can read every name (Scanner) or flip to the right letter (Hacker). The difference is massive.",
        story: `Let's play a game called **"Find Zoe"**.
        
        I hand you a phone book with 1,000,000 names. You need to find "Zoe".

        **Method A: The Scroller (Novice)**
        You start at the very first page and read every single name. *"Aaron... Abby... Adam..."*
        
        *The Problem:* Zoe starts with 'Z'. You have to read 999,999 names before you find her. If the book doubles in size, your work doubles. This is **O(n)**.

        **Method B: The Hacker (Pro)**
        You don't read names. You grab the side tab labeled **'Z'** and flip exactly to the end.
        
        *The Power:* It doesn't matter if the book has 10 names or 10 billion names. You flip to 'Z' in **one motion**. This is **O(1)**.

        For 5 names, nobody cares. But for **1 Billion Users** (like Facebook)? Method A takes 30 years. Method B takes 0.1 seconds.`,
        revisionHook: "Complexity measures STEPS, not SECONDS.",
        animationType: 'speed_comparison',
        belAngle: {
            questionStyle: "Why don't we measure algorithm speed in seconds?",
            answer: "Because hardware speeds vary. We need a metric independent of the machine.",
            confusion: "Faster computer != Better Algorithm. A supercomputer running O(n^2) will eventually lose to a phone running O(log n)."
        },
        content: (
            <div className="space-y-6">
                <SketchCard title="The Race">
                    <SpeedComparison />
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 1, question: "Why don't we measure algorithms in percentages or seconds?", options: ["Because hardware speeds vary", "Because seconds act differently in code", "Because it's impossible"], correctIndex: 0, explanation: "Exactly! A fast code on a slow computer might look slow. We need a hardware-independent metric." },
            { id: 2, question: "What is the 'Input Size' usually called?", options: ["x", "n", "i"], correctIndex: 1, explanation: "We use 'n' to represent the number of items we are processing." },
            { id: 1001, question: "If 'The Scroller' takes 1 sec per contact, how long for 100 contacts?", options: ["1 sec", "100 secs", "Constant time"], correctIndex: 1, explanation: "Linear scaling: 100 * 1 = 100 seconds." },
            { id: 1002, question: "Does 'Big-O' tell you exactly how many seconds an algorithm runs?", options: ["Yes, precise seconds", "No, it measures scalability/growth", "Yes, but only for fast computers"], correctIndex: 1, explanation: "It measures how the number of operations GROWS as input grows, not wall-clock time." }
        ]
    },
    {
        id: '2',
        module: MODULE_NAME,
        title: 'What is Time Complexity?',
        shortTitle: '2. Time Complexity',
        type: SectionType.CONCEPT,
        slug: 'what-is-time-complexity',
        definition: "Formally, Time Complexity estimates the number of elementary operations performed by the algorithm in relation to the input size. Simply put: 'If I give you n items, how many times do you have to touch them?'",
        why: "It predicts how your code behaves as data grows. Will it slow down slightly, or will it freeze properly?",
        example: "Scanning 5 items at a checkout = 5 Beeps. Scanning 100 items = 100 Beeps. This is Linear Time O(n).",
        story: `Forget the clock. Think about **Effort**.

        It's like scanning items at a supermarket checkout.
        Scanning 5 items? 5 Beeps.
        Scanning 100 items? 100 Beeps.
        
        That's **Linear Time O(n)**.

        If you had a magic scanner that beeped ONCE for the whole cart regardless of size, that would be **Constant Time O(1)**.
        
        We represent this effort using **Big-O Notation** because we care about the worst-case scenario (when the cart is full!).`,
        revisionHook: "Effort = Function of Input Size (n)",
        animationType: 'loop_visualizer',
        belAngle: {
            questionStyle: "A loop runs from 1 to n. What is the complexity?",
            answer: "O(n) (Linear Time)",
            confusion: "Don't overcomplicate it. One loop = O(n). Nested loop = O(n^2)."
        },
        content: (
            <div className="space-y-6">
                <CodeSnippet
                    title="Real World: The Beeping Scanner"
                    code={`
// n is the number of items in your cart
function scanGroceries(cart) {
    for (let item of cart) {
        console.log("Beep!"); // 1 Operation
    }
}
// 10 items = 10 beeps
// n items = n beeps
// Time Complexity = O(n)`}
                />
            </div>
        ),
        mcqs: [
            { id: 3, question: "Time complexity counts...", options: ["Seconds passed", "Operations performed", "Lines of code"], correctIndex: 1, explanation: "It counts the fundamental steps/operations relative to input size." },
            { id: 4, question: "If a loop runs from 1 to n, what is the complexity?", options: ["O(1)", "O(n)", "O(n^2)"], correctIndex: 1, explanation: "One step for each of the n items." },
            { id: 201, question: "What if a loop runs from 1 to n, but steps by 2 (i+=2)?", options: ["O(n)", "O(n/2)", "O(log n)"], correctIndex: 0, explanation: "It runs n/2 times. We drop constants, so it's still O(n)." },
            { id: 202, question: "Two separate loops: one runs 'n' times, the next runs 'm' times. Total?", options: ["O(n * m)", "O(n + m)", "O(n^2)"], correctIndex: 1, explanation: "Since they are not nested, we add their complexities." },
            { id: 203, question: "Code that prints 'Hello' 5 times, regardless of n?", options: ["O(n)", "O(5)", "O(1)"], correctIndex: 2, explanation: "Constant time. It doesn't grow with input n." }
        ]
    },
    {
        id: '3',
        module: MODULE_NAME,
        title: 'What is Space Complexity?',
        shortTitle: '3. Space Complexity',
        type: SectionType.CONCEPT,
        slug: 'what-is-space-complexity',
        definition: "Space Complexity is the total amount of memory space that an algorithm uses during its execution essentially as a function of the size of the input. Simply put, it measures how much extra RAM your code needs to finish the job.",
        why: "Memory is expensive and limited. If your app eats all the RAM, the OS will kill it (crash).",
        example: "Sorting a deck of cards on a table. Input Space = The Cards. Auxiliary Space = The empty spots on the table you use to move cards around.",
        story: `This is the **"Backpack Problem"**.
        
        **Input Space:** The space taken by the data itself. (The books you have to study). You can't change this.
        
        **Auxiliary Space:** The **extra** scratch paper you need while calculating. This is what we optimize!
        
        Ideally, we want the "Extra" stuff to be **O(1)** (Constant). Meaning, even if I give you 1000 books, you only need 1 sheet of scratch paper.
        
        If you need 1 sheet per book, that's **O(n)** space, which is expensive!`,
        revisionHook: "Auxiliary Space = Extra Scratch Paper",
        animationType: 'none', // Custom illustration in content
        belAngle: {
            questionStyle: "Does Input Space count towards Auxiliary Space?",
            answer: "No. Auxiliary Space is only the EXTRA memory used.",
            confusion: "Total Space = Input + Auxiliary. Usually we optimize Auxiliary."
        },
        content: (
            <div className="space-y-6">
                <SketchCard title="Your Memory Desk">
                    <div className="flex gap-2 justify-center py-6">
                        <div className="w-16 h-16 border-2 border-dashed border-gray-400 bg-gray-100 flex items-center justify-center text-xs text-center p-1">Input (Can't change)</div>
                        <div className="w-1 bg-black mx-2"></div>
                        <div className="w-16 h-16 border-2 border-black bg-highlight flex items-center justify-center animate-bounce text-xs text-center p-1 font-bold">Extra Vars</div>
                    </div>
                    <p className="text-center text-sm pt-2">Ideally, we want the "Extra" stuff to be O(1) (Constant).</p>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 5, question: "What is Auxiliary Space?", options: ["The input array size", "Extra temporary memory used", "Hard drive space"], correctIndex: 1, explanation: "It's the temporary workspace your algorithm needs to run." },
            { id: 6, question: "If you create a new array of size 'n' inside your function, what's the space complexity?", options: ["O(1)", "O(n)", "O(n^2)"], correctIndex: 1, explanation: "You allocated memory proportional to the input size." },
            { id: 301, question: "What is 'In-Place' sorting?", options: ["Sorting using O(1) auxiliary space", "Sorting on a hard drive", "Sorting without changing the array"], correctIndex: 0, explanation: "It means we don't use extra arrays/memory proportional to n." },
            { id: 302, question: "If function A calls function B, does function B's variables count towards total space?", options: ["Yes", "No", "Only if global"], correctIndex: 0, explanation: "All active memory usage counts towards the total space complexity." },
            { id: 303, question: "Modifying the input array directly usually helps improve...", options: ["Time Complexity", "Space Complexity", "Code Readability"], correctIndex: 1, explanation: "By reusing the input space, we save on Auxiliary Space." }
        ]
    },
    {
        id: '4',
        module: MODULE_NAME,
        title: 'Input Size (n) – The "Heart" of Complexity',
        shortTitle: '4. Input Size (n)',
        type: SectionType.CONCEPT,
        slug: 'input-size-n',
        definition: "In algorithmic analysis, 'n' denotes the size of the input data, such as the number of elements in an array or vertices in a graph. Simply put, 'n' is just 'The Size of the Pile' that determines how hard the computer has to work.",
        why: "We ignore small inputs because everything is fast when n=10. We engineer for when n=1,000,000.",
        example: "Sorting a playlist: n = number of songs. Searching a dictionary: n = number of words.",
        story: `When you see **O(n)**, don't get scared of the math.
        **n** just means **"The Size of the Pile"**.

        *   Sorting a Spotify playlist? **n = number of songs.**
        *   Searching a Dictionary? **n = number of words.**
        *   Processing Instagram feed? **n = number of posts.**

        We only care about what happens when 'n' gets **HUGE**.
        
        If an algorithm is O(n²), and n=10, it involves 100 steps. Fast.
        But if n=1,000,000, it involves 1,000,000,000,000 steps. **Timeout Error!**`,
        revisionHook: "n = The Size of the Pile",
        animationType: 'none',
        belAngle: {
            questionStyle: "In the expression O(n + 100000), what is the complexity?",
            answer: "O(n)",
            confusion: "Even though 100,000 is big, it's a constant. 'n' can encompass billions, so it dominates."
        },
        content: (
            <div className="flex justify-around items-end h-40 border-b-2 border-black pb-2 mt-4 max-w-lg mx-auto">
                <div className="w-12 bg-accent border-2 border-black h-10 flex items-center justify-center text-xs">Small (10)</div>
                <div className="w-12 bg-accent border-2 border-black h-20 flex items-center justify-center text-xs">Med (100)</div>
                <div className="w-12 bg-accent border-2 border-black h-32 flex items-center justify-center text-xs">Big (1k)</div>
                <div className="w-12 bg-red-500 border-2 border-black h-full flex items-center justify-center text-white font-bold text-xs animate-pulse">Huge (1M)</div>
            </div>
        ),
        mcqs: [
            { id: 7, question: "What does 'n' represent?", options: ["The variable name", "The input size", "The number of loops"], correctIndex: 1, explanation: "n is the magnitude of data we are dealing with." },
            { id: 1005, question: "We care about complexity when n is?", options: ["Small", "Zero", "Huge"], correctIndex: 2, explanation: "Scale matters most." },
            { id: 401, question: "For a function processing a string, 'n' is usually...", options: ["26", "The string length", "100"], correctIndex: 1, explanation: "The number of characters in the string dictates the work." }
        ]
    },
    {
        id: '5',
        module: MODULE_NAME,
        title: 'Best, Average & Worst Case',
        shortTitle: '5. Best/Avg/Worst',
        type: SectionType.VISUALIZATION,
        slug: 'best-avg-worst-case',
        definition: "These terms (Ω, Θ, O) describe the lower, tight, and upper bounds of an algorithm's performance curve. Simply put, they tell you the Best, Average, and Worst-case scenarios depending on how 'lucky' or 'unlucky' your input data is.",
        why: "We always plan for the Worst Case (Big-O) because we can't rely on luck in production systems.",
        example: "Finding your keys: Best Case = In your pocket (1s). Worst Case = Lost in the attic (Hours).",
        story: `Let's play "Find the Key". Imagine you lost your house keys in a messy room.

        **Ω (Omega) - Best Case**
        You put your hand in your pocket... **FOUND THEM!** (1 second). This is pure luck. We never engineer for this.

        **Θ (Theta) - Average Case**
        You look under the couch, on the table... find them after a few minutes. This is realistic.

        **O (Big O) - Worst Case**
        You search *EVERYWHERE*. They are in the very last place you look.
        **This is what we engineer for.** Note: When we say 'Complexity', we almost always mean **Big-O** (Worst Case).`,
        revisionHook: "Big-O = Worst Case = The Guarantee",
        animationType: 'search_visualizer',
        belAngle: {
            questionStyle: "Which notation represents the lower bound (Best Case)?",
            answer: "Big-Ω (Omega)",
            confusion: "O = Upper Bound (Worst). Ω = Lower Bound (Best). Θ = Tight Bound (Average)."
        },
        content: <SearchVisualizer />,
        mcqs: [
            { id: 8, question: "Why do programmers care most about Worst Case (Big O)?", options: ["It's unlikely to happen", "It guarantees performance won't get worse than this", "It's the easiest to calculate"], correctIndex: 1, explanation: "If we plan for the worst, our users are never disappointed." },
            { id: 102, question: "Which notation represents the worst-case scenario?", options: ["Big-Ω", "Big-θ", "Big-O"], correctIndex: 2, explanation: "Big-O is the upper bound." },
            { id: 501, question: "Which notation represents the 'Best Case'?", options: ["Big-O", "Big-Omega (Ω)", "Big-Theta (Θ)"], correctIndex: 1, explanation: "Omega (Ω) is the lower bound (lucky case)." },
            { id: 502, question: "Why do we rarely optimize for the best case?", options: ["It happens too often", "We can't rely on luck", "It is impossible to calculate"], correctIndex: 1, explanation: "Engineering is about guarantees. Best case is a bonus, not a plan." },
            { id: 503, question: "Finding an item at the very first index of an array is...", options: ["O(n)", "O(1) - Best Case", "O(log n)"], correctIndex: 1, explanation: "You touched 1 item. Instant success. But we still say the search is O(n) overall." }
        ]
    },
    {
        id: '6',
        module: MODULE_NAME,
        title: 'Making Sense of the Graphs',
        shortTitle: '6. Notations',
        type: SectionType.CONCEPT,
        slug: 'complexity-graphs',
        definition: "Asymptotic Analysis evaluates the performance of an algorithm in the limit (as n grows to infinity). Simply put, we use graphs to visualize the 'Speed Limit', ignoring constants to focus on the long-term trend.",
        why: "It simplifies the math. We don't care if it's 2n or 3n, we care that it's LINEAR.",
        example: "2n + 5 steps becomes O(n).",
        story: `Don't be intimidated by the squiggly lines. It's just a way to visualize growth.
        
        **The Rule of "Ignoring the Fluff"**
        If your code takes **2n + 5** steps:
        1. Ignore the **5** (It's tiny compared to a million).
        2. Ignore the **2** (Multipliers don't change the curve shape).
        3. Result: Just **O(n)**.

        We are looking for the "Order of Magnitude".`,
        revisionHook: "Drop constants. Keep the highest power of n.",
        animationType: 'complexity_graph',
        belAngle: {
            questionStyle: "Simplify O(3n^2 + 100n + 500)",
            answer: "O(n^2)",
            confusion: "We only keep the term that grows the fastest (n^2). The rest is noise at scale."
        },
        content: <ComplexityGraph types={['O(n)', 'O(1)']} />,
        mcqs: [
            { id: 103, question: "A loop runs n/2 times. Complexity?", options: ["O(n/2)", "O(n)", "O(1)"], correctIndex: 1, explanation: "Constants (1/2) are ignored." },
            { id: 1006, question: "In O(2n + 5), which part do we keep?", options: ["2n", "5", "n"], correctIndex: 2, explanation: "Drop constants and coefficients." },
            { id: 601, question: "A flat horizontal line on the complexity graph represents...", options: ["O(n)", "O(1)", "O(n^2)"], correctIndex: 1, explanation: "Time does not increase as input grows. Constant." },
            { id: 602, question: "Which curve shoots up the fastest?", options: ["Linear (Straight line)", "Logarithmic (Flattens out)", "Exponential (Skyrockets)"], correctIndex: 2, explanation: "Exponential/Quadratic curves grow incredibly fast." }
        ]
    },
    {
        id: '10', // Identifying ID kept
        module: MODULE_NAME,
        title: 'The Complexity Ladder',
        shortTitle: '10. The Ladder',
        type: SectionType.VISUALIZATION,
        slug: 'complexity-ladder',
        definition: "The Complexity Ladder ranks function growth rates to compare algorithm efficiency classes. Simply put, it's a hierarchy of speed where we strive to move UP towards O(1).",
        why: "Knowing this order separates a junior dev from a senior dev. You need to know if your solution is 'fast enough'.",
        example: "O(1) > O(log n) > O(n) > O(n log n) > O(n^2)",
        story: `Here is the hierarchy of speed, from fastest (best) to slowest (worst):

        ⚡ **O(1) - Constant:** Lightning. Instant access. (Hashtables, Arrays by index).
        
        ✈️ **O(log n) - Logarithmic:** Jet Plane. Cuts problem in half each time. (Binary Search).
        
        🏃 **O(n) - Linear:** Runner. Check every item once. (For-loops).
        
        🚂 **O(n log n) - Linearithmic:** Freight Train. Decent for sorting. (Merge Sort).
        
        🐌 **O(n²) - Quadratic:** Snail. Painfully slow. (Nested Loops).
        
        💀 **O(2^n) - Exponential:** The Heat Death of the Universe. (Brute Force passwords). Avoid at all costs!`,
        revisionHook: "O(1) is Heaven. O(n^2) is Hell.",
        animationType: 'complexity_ladder',
        belAngle: {
            questionStyle: "Which is faster: O(n) or O(log n)?",
            answer: "O(log n)",
            confusion: "Log n grows much slower than n. For n=1,000,000: n is 1 million, log n is just 20."
        },
        content: (
            <div className="space-y-6">
                <ComplexityGraph types={['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)']} />
                <SketchCard title="The 'Smart' Sort (O n log n)">
                    <div className="space-y-4">
                        <p>You'll see <strong>O(n log n)</strong> everywhere in sorting. It's the "Sweet Spot" between fast and slow.</p>
                        <div className="bg-orange-50 p-2 text-center font-bold border rounded text-orange-800">
                            n × log n = Efficient Sorting
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 14, question: "Which is the fastest complexity?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 0, explanation: "O(1) is constant means instant." },
            { id: 15, question: "Which complexity should you generally avoid for large data?", options: ["O(n log n)", "O(n)", "O(n^2)"], correctIndex: 2, explanation: "n-squared grows very fast. If n=10,000, n^2 is 100,000,000!" },
            { id: 10010, question: "Which is the 'slowest' among these?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "O(n) grows faster than O(log n) and O(1)." },
            { id: 10011, question: "Sorting algorithms usually fall into which category?", options: ["O(1)", "O(n log n)", "O(n)"], correctIndex: 1, explanation: "Merge Sort, Quick Sort, etc. are typically O(n log n)." },
            { id: 10012, question: "Is O(2^n) ever acceptable?", options: ["Always", "Only for very small n", "For big data"], correctIndex: 1, explanation: "Exponential time is only feasible when n is tiny (e.g. < 20)." }
        ]
    },
    {
        id: '11',
        module: MODULE_NAME,
        title: 'O(log n) – The Magic of Halving',
        shortTitle: '11. O(log n)',
        type: SectionType.VISUALIZATION,
        slug: 'log-n-magic',
        definition: "Logarithmic Time O(log n) describes an algorithm where the number of operations grows slowly as the logarithm of the input size. Simply put, it means the work only increases by 1 step every time the input doubles (Divide and Conquer).",
        why: "It allows us to search billions of items in milliseconds (like Google logic).",
        example: "Binary Search: Looking for a word in a dictionary. You don't read every page; you split it in half repeatedly.",
        story: `**"Divide and Conquer"**
        
        Think of the Phonebook Game:
        I have a number in my head between 1 and 100.
        
        1. You guess 50. I say "Lower". (Boom! 50-100 is gone).
        2. You guess 25. I say "Higher". (Boom! 1-25 is gone).
        
        **You eliminate HALF the possibilities with every step.**
        
        Even if 'n' is a Billion, log(n) is tiny (~30 steps)! This is why specific databases are so fast.`,
        revisionHook: "Halving the input? It's O(log n).",
        animationType: 'none',
        belAngle: {
            questionStyle: "How many steps to Binary Search 1000 items?",
            answer: "~10 steps  (2^10 = 1024)",
            confusion: "It's not n/2 (500 steps). It's log2(n)."
        },
        content: (
            <div className="space-y-6">
                <div className="flex flex-col items-center gap-2 mt-4 opacity-80">
                    <div className="w-full bg-accent h-6 border border-black flex items-center justify-center text-xs">Full Problem</div>
                    <div className="w-1/2 bg-accent h-6 border border-black flex items-center justify-center text-xs">Half</div>
                    <div className="w-1/4 bg-accent h-6 border border-black flex items-center justify-center text-xs">Quarter</div>
                    <div className="w-8 bg-accent h-6 border border-black flex items-center justify-center text-xs">Done</div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 16, question: "What happens in O(log n)?", options: ["The work doubles", "The work implies a loop", "The problem size is cut in half repeatedly"], correctIndex: 2, explanation: "Classic 'Divide and Conquer' approach." },
            { id: 104, question: "Binary Search is efficient because it is:", options: ["O(n)", "O(log n)", "O(n^2)"], correctIndex: 1, explanation: "It halves the search space every step." },
            { id: 1101, question: "If you double the input size in O(log n), how many extra steps?", options: ["Double the steps", "1 extra step", "Zero extra steps"], correctIndex: 1, explanation: "Log means 'How many times can I divide by 2?'. Doubling input adds just 1 division." },
            { id: 1102, question: "Which real-world action is O(log n)?", options: ["Reading a book page by page", "Looking up a word in a dictionary", "Shuffling cards"], correctIndex: 1, explanation: "You open the middle, decide left/right, repeat." },
            { id: 1103, question: "log2(8) = ?", options: ["2", "3", "4"], correctIndex: 1, explanation: "2 * 2 * 2 = 8. Three doublings." }
        ]
    },
    {
        id: '12',
        module: MODULE_NAME,
        title: 'Nested Loops – The O(n²) Trap',
        shortTitle: '12. Nested Loops',
        type: SectionType.VISUALIZATION,
        slug: 'nested-loops',
        definition: "Quadratic Time O(n²) represents an algorithm whose performance is directly proportional to the square of the size of the input data. Simply put, it happens when you have a 'Loop inside a Loop' processing every item against every other item.",
        why: "It's a performance killer. It's okay for small scripts, but catastrophic for big data.",
        example: "Finding duplicate clothes in a pile by checking every shirt against every other shirt.",
        story: `The **"Loop inside a Loop"**.
        
        Imagine a clock.
        The **Hour Hand** is the Outer Loop (i).
        The **Minute Hand** is the Inner Loop (j).
        
        For every single hour that passes, the minute hand runs 60 times.
        
        Mathematically: **n * n = n²**
        
        If you see a nested loop iterating over the same collection, your alarm bells should ring: **O(n²)**.`,
        revisionHook: "Loop inside Loop = O(n^2)",
        animationType: 'nested_loop_visualizer',
        belAngle: {
            questionStyle: "Is a loop with two variable declarations O(n^2)?",
            answer: "No. Only if one loop is INSIDE the other.",
            confusion: "for(i..){ for(j..) } is O(n^2).  for(i..){} for(j..){} is O(n)."
        },
        content: (
            <div className="space-y-6">
                <NestedLoopVisualizer />
                <CodeSnippet
                    title="The Slowpoke Code"
                    code={`
// Printing a multiplication table
for (let i = 1; i <= n; i++) {       // Runs n times
    for (let j = 1; j <= n; j++) {   // Runs n times for EACH i
        console.log(i * j); 
    }
}
// Total operations = n * n`}
                />
            </div>
        ),
        mcqs: [
            { id: 17, question: "How do you identify O(n²) usually?", options: ["A single loop", "Two loops", "Nested loops"], correctIndex: 2, explanation: "A loop inside another loop is the classic sign." },
            { id: 1016, question: "Does O(n^2) scale well?", options: ["Yes, perfectly", "No, it gets slow very fast", "It is instant"], correctIndex: 1, explanation: "Quadratic growth is bad for large n." },
            { id: 1201, question: "If Loop A runs 'n' times, and Loop B (INSIDE A) runs 10 times, complexity?", options: ["O(n)", "O(n^2)", "O(10n) -> O(n)"], correctIndex: 2, explanation: "The inner loop is constant size (10). It doesn't grow with n. So it's O(10n) -> O(n)." },
            { id: 1202, question: "Bubblesort compares every pair. What is its complexity?", options: ["O(n)", "O(n^2)", "O(log n)"], correctIndex: 1, explanation: "Nested loops checking every pair = n * n." },
            { id: 1203, question: "Can a single loop be O(n^2)?", options: ["No, impossible", "Yes, if the loop contains a heavy operation (like .indexOf)", "Only in C++"], correctIndex: 1, explanation: "Yes! If the body of the loop calls a function that takes O(n) time, total is n * n = O(n^2)." }
        ]
    },
    {
        id: '13',
        module: MODULE_NAME,
        title: 'Recursion - The Hidden Memory Costs',
        shortTitle: '13. Recursion Space',
        type: SectionType.VISUALIZATION,
        slug: 'recursion-space',
        definition: "Recursive Space Complexity is determined by the maximum depth of the active function calls in the call stack. Simply put, every time a function calls itself, it eats up a slice of memory until the definition is complete.",
        why: "It's elegant code, but if you go too deep, you crash the browser (Stack Overflow).",
        example: "Russian Nesting Dolls. You can't close the big doll until all the smaller ones are inside.",
        story: `Recursion is elegant, but it's not free.
        
        **The Stack of Plates Analogy:**
        Every time a function calls itself, it's like putting a new plate on a stack. You can't finish the bottom plate (function) until you clear the top ones.
        
        Each call takes up memory in the **"Call Stack"**.
        Too many calls? **Stack Overflow!**
        
        Common Mistake: Thinking recursion is O(1) space. It's usually O(n) (depth of tree).`,
        revisionHook: "Recursion Depth = Space Needed",
        animationType: 'recursion_visualizer',
        belAngle: {
            questionStyle: "What error occurs if recursion goes too deep?",
            answer: "Stack Overflow",
            confusion: "It's not 'Out of Heap Memory'. It's the 'Call Stack' that fills up."
        },
        content: <RecursionVisualizer />,
        mcqs: [
            { id: 18, question: "Does recursion use extra space?", options: ["No, it's free", "Yes, O(n) stack space usually", "Only if variables are used"], correctIndex: 1, explanation: "The computer has to remember where to return to for every single call." },
            { id: 1018, question: "Which data structure tracks recursion?", options: ["Queue", "Stack", "Map"], correctIndex: 1, explanation: "The Call Stack." },
            { id: 1301, question: "What clears the recursion stack?", options: ["Calling the function again", "Returning from the function", "Adding more memory"], correctIndex: 1, explanation: "When a function returns, its 'plate' is removed from the stack." },
            { id: 1302, question: "Is recursive space auxiliary?", options: ["Yes", "No", "Depends"], correctIndex: 0, explanation: "Yes, it is extra memory used by the algorithm's execution mechanism." }
        ]
    },
    {
        id: '15',
        module: MODULE_NAME,
        title: 'Summary & Cheat Sheet',
        shortTitle: '15. Recap',
        type: SectionType.SUMMARY,
        slug: 'complexity-summary',
        definition: "A concise synthesis of asymptotic analysis principles and Big-O notation. Simply put, the golden rules you need to memorize to pass your interview.",
        why: "Memorize these patterns to breeze through technical interviews.",
        example: "Drop Constants. Worst Case matters. Nested Loops are slow.",
        story: `**The Golden Rules:**
        
        1. **Drop the constants:** 2n becomes n. 500n becomes n.
        2. **Worst Case is King:** Always assume the input is "unlucky" (Big-O).
        3. **Nested Loops?** Probably O(n²).
        4. **Halving the input?** Definitely O(log n).
        5. **Recursion?** Watch your stack space!`,
        revisionHook: "Review this before your interview.",
        animationType: 'none',
        belAngle: {
            questionStyle: "What's the one thing to remember?",
            answer: "Big-O measures Scalability, not Speed.",
            confusion: "It's about how the runtime grows, not how fast it runs today."
        },
        content: (
            <div className="space-y-4">
                <SketchCard title="Success!" className="bg-yellow-50">
                    <p className="text-center font-bold text-blue-600 text-xl mt-4">You're ready! 🚀</p>
                </SketchCard>
            </div>
        ),
        mcqs: []
    }
];
