export const module6Telugu: Record<string, any> = {
    '601': {
        title: 'Queue ante enti? (Roller Coaster Line)',
        definition: "Queue ante oka linear data structure, idi First In, First Out (FIFO) principle ni follow avutundi. Roller coaster kosam line lo nilvvadam laaga think cheyandi — first ga vachina vyakthi first ga ride chesthadu. Cutting ledu!",
        why: "Queues computing lo ekkadaina untaayi. Mee operating system CPU tasks schedule cheyadaniki queues use chesthundi, mee printer print jobs manage cheyadaniki queue use chesthundi, web servers incoming requests handle cheyadaniki queues use chesthayi, mariyu mee keyboard lo kuda buffer queue untundi. Things vachina order lo process avvalsina prathi chota, queue answer.",
        example: "Amusement park lo roller coaster line ni imagine cheyandi. People line BACK lo (Rear) join avuthaaru. People FRONT nundi ride lo ekkuthaaru. Meeru first vasthe, meeru first ride chesthaaru. Meeru last vasthe, meeru longest wait chesthaaru.",
        story: `Deenni ground up nundi build cheddaam.

**Roller Coaster Line Analogy**
Amusement park lo oka line ni imagine cheyandi. Andaru follow ayye oka rule undi: first ga vachina vyakthi first ga ride chesthadu. Cutting ledu, exceptions levu.

**Core Principle: FIFO**
FIFO ante **F**irst **I**n, **F**irst **O**ut.
Line lo *first* ga join ayyina vyakthi *first* ga leave avuthaaru (ride ekkuthaaru). Idi Stack ki exact opposite (Stack LIFO).

**Essential Terminology**
- **Front:** Eppudu line lo first person ni point chese pointer — next ga ride lo ekkaboyye vyakthi. Idi deletion end.
- **Rear:** Just join ayyina last person ni eppudu point chese pointer. Idi insertion end.
- **Enqueue:** New person Rear lo line lo join ayye action (insertion).
- **Dequeue:** First person Front nundi line ni vadile action (deletion).
- **Peek:** Front lo evaru unnaro choodadam, kani vaallani actually remove cheyyakunda.

**Stack vs Queue — Key Difference**
- **Stack:** Oka end maatrame (Top). LIFO. Books pile laaga.
- **Queue:** Rendu ends (Front and Rear). FIFO. People line laaga.

Stack lo same end nundi add chesi remove chesthaaru. Queue lo oka end lo add chesi veroka end nundi remove chesthaaru. Ee two-pointer system queues ni unique chesthundi.`,
        revisionHook: "Queue = FIFO (First In, First Out). Rear lo Enqueue, Front nundi Dequeue.",
        belAngle: {
            questionStyle: "Queue ye principle ni follow avutundi, mariyu stack nundi ela different?",
            answer: "Queue FIFO (First In, First Out) ni follow avutundi. First ga add chesina element first ga remove avutundi. Stack LIFO (Last In, First Out) ni follow avutundi — exact opposite.",
            confusion: "FIFO ni LIFO tho confuse cheyakandi. FIFO = Queue (store lo line laaga). LIFO = Stack (plates pile laaga). Key difference: Queue RENDU ends use chesthundi (Front & Rear), Stack OKA end maatrame use chesthundi (Top)."
        }
    },
    '602': {
        title: 'Operations & Error States',
        definition: "Queue operations rendu pointers chuttoo revolve avuthayi: Front (deletion kosam) mariyu Rear (insertion kosam). Enqueue Rear lo element add chesthundi. Dequeue Front nundi element remove chesthundi. Rendu critical error states untaayi: Overflow (full lo enqueue cheyadam) mariyu Underflow (empty lo dequeue cheyadam).",
        why: "Front mariyu Rear pointers ela move avuthaayo understand chesukovadam queue ni correctly implement cheyadaniki essential. Stacks laagane queues lo kuda Overflow mariyu Underflow untaayi — mariyu array-based queues ki unique ga 'False Overflow' ane additional trap untundi, idi chaalaa students ni confuse chesthundi.",
        example: "Overflow: Roller coaster line maximum capacity ki vasthundi. Bouncer 'Inka allow cheyyamu!' antaadu. Meeru enqueue cheyadaniki try chesthaaru kani cheyaleru. Underflow: Ride operator empty line choodthaadu — 'Evvarini ride lo ekkisthaa? Ghost ni aa?' antaadu. Meeru dequeue cheyadaniki try chesthaaru kani evvaru ledu.",
        story: `**Enqueue mariyu Dequeue Mechanics**

**Enqueue cheyadam (Line lo join avvadam):**
1. First, queue full ga undaaa check cheyandi. (Space unda?)
2. Space unte, \`Rear\` pointer ni oka step forward ki move cheyandi.
3. \`Rear\` point chesthunna place lo new item ni pettandi.

**Dequeue cheyadam (Line nundi remove avvadam):**
1. First, queue empty ga unda check cheyandi. (Evvaru line lo unnaru?)
2. Empty kaadante, \`Front\` lo unna item ni theeyandi.
3. \`Front\` pointer ni oka step forward ki move cheyandi.

**Observe cheyandi:** Rendu pointers SAME direction lo move avuthayi (forward). Rear mundu velthundi, Front venakal follow avuthundi. Vaati madhya unna space mee active queue.

**Rendu Nightmare Scenarios**

**1. Queue Overflow 🚫**
Sold-out concert venue ni imagine cheyandi. Line door bayata varaku stretch ayyundi, manager "FULL — Entry Ledu" ani board pettistaadu. Code lo, Rear maximum array size ki reach ayyinappudu enqueue cheyaalani try chesthe, Queue Overflow error vasthundi.

**2. Queue Underflow 👻**
Empty amusement park lo ride operator ni imagine cheyandi. Line lo literally evvaru ledu, kani operator next person ni ride lo pampaalani try chesthaadu. Pampataniki evvaru ledu! Code lo, Front lo valid elements lekapoyinappudu dequeue cheyaalani try chesthe, Queue Underflow error vasthundi.

**Peek — Safe Check**
Peek me Front element ni remove cheyyakunda choodataniki allow chesthundi. Ride operator next evaru unnaro check chesinatu — kani vaallani ride lo ekkinchadam kaadu. Time complexity: O(1).`,
        revisionHook: "Enqueue = Rear forward. Dequeue = Front forward. Overflow = Full queue. Underflow = Empty queue.",
        belAngle: {
            questionStyle: "Queue Underflow error enduku vasthundi?",
            answer: "Empty queue nundi dequeue (remove) cheyadaniki try chesinappudu Queue Underflow vasthundi. Remove cheyadaniki elements levu.",
            confusion: "Overflow ni Underflow tho confuse cheyakandi. Overflow = too many items (full lo enqueue cheyadam). Underflow = items levu (empty lo dequeue cheyadam). Stacks lo unna same concept."
        }
    },
    '603': {
        title: 'Implementation & "False Overflow" Problem',
        definition: "Queues ni arrays leda linked lists use chesi implement cheyachu. Array-based queues ki 'False Overflow' ane unique problem vasthundi — Rear end ki reach avutundi kani front lo empty slots untaayi. Solution Circular Queue. Anni queue operations (Enqueue, Dequeue, Peek) yokka time complexity O(1), space complexity O(n).",
        why: "Implementation ni understand chesukovadam circular queues enduku invent ayyaayo reveal chesthundi. Simple array tho queue implement chesi false overflow problem ni solve cheyyakapothe, real applications lo massive amounts of memory waste avutundi. Idi classic interview topic.",
        example: "False Overflow: 5 seats unna bus ni imagine cheyandi. 5 people ekkuthaaru (Rear=4). Tarvata 2 people front nundi diguthaaru (Front=2). Ippudu seats 0 mariyu 1 empty, kani Rear end lo undi — bus full anukuntharu! Solution: Rear pointer ni empty seats ki wrap cheyandi — ade Circular Queue.",
        story: `**Queue Build Cheyadaniki Rendu Ways**

**1. Array Method**
Elements hold cheyadaniki array use chesi, queue yokka beginning mariyu end track cheyadaniki rendu integer variables — \`front\` mariyu \`rear\` — use chesthaaru.
- **Pros:** Fast, simple, fixed-size queues ki great.
- **Cons:** "False Overflow" problem vasthundi (kinda choodandi). Wasted space ni reclaim cheyadam kashtam.

**2. Linked List Method**
Prathi saari enqueue chesinappudu new Node create chesi Rear lo attach chesthaaru. Prathi saari dequeue chesinappudu Front lo unna Node ni remove chesthaaru.
- **Pros:** Dynamic size. False overflow raadu. Computer lo RAM unnantha varaku grow avutundi.
- **Cons:** Pointers kosam extra memory. Memory scattered ga untundi, cache performance ni affect chesthundi.

**"False Overflow" Problem**
Array-based queues yokka biggest gotcha idi. Ee scenario choodandi:
- Size 5 unna queue: \`[_, _, _, _, _]\`
- 5 saarlu Enqueue: \`[A, B, C, D, E]\` (Rear = 4, full!)
- 3 saarlu Dequeue: \`[_, _, _, D, E]\` (Front = 3)
- 'F' ni enqueue cheyaalani — Rear index 4 lo undi. Array "Nenu full!" antundi
- Kani positions 0, 1, 2 empty ga unnaayi! Space UNDI!

Array aa 3 empty slots ni waste chesthundi. Idi "False Overflow."

**Fix: Circular Queue (modulo arithmetic use chesi)**
Front mariyu Rear ni linearly move chese badulu, modulo operator use chesi wrap chesthaamu: \`rear = (rear + 1) % SIZE\`. Rear end ki reach ayinappudu, index 0 ki loop back avuthundi.

**Time Complexity Report**
- **Enqueue:** O(1) — Rear lo place chesi pointer move cheyadam. Instant.
- **Dequeue:** O(1) — Front nundi theesi pointer move cheyadam. Instant.
- **Peek:** O(1) — Front ni choodadam. Instant.
- **Search:** O(n) — Queue motham scan cheyaali.

**Space Complexity:** O(n) — Queue lo n elements kosam space kaavaali.`,
        revisionHook: "Array queues space waste chesthayi (False Overflow). Fix = Circular Queue (rear = (rear+1) % SIZE). Anni operations O(1).",
        belAngle: {
            questionStyle: "'False Overflow' problem enti mariyu daanni ela solve chesthaaru?",
            answer: "False Overflow linear array queues lo vasthundi — Rear end ki reach avutundi kani dequeue operations valla beginning lo empty slots untaayi. Circular Queue use chesi solve chesthaaru — pointers modulo use chesi wrap around avuthayi: (rear+1) % SIZE.",
            confusion: "False overflow lo queue actually full undi ani anukokandi. Array lo empty spots unnaayi — kani linear implementation vaatini ela reuse cheyaalo telidhu. Circular queue deenni elegantly solve chesthundi."
        }
    },
    '604': {
        title: 'Types of Queues & Circular Queue',
        definition: "Naalu main types of queues untaayi: Simple Queue (basic FIFO), Circular Queue (space reuse cheyadaniki wrap around avutundi), Priority Queue (arrival order kaadu, importance basis ga process avuthayi), mariyu Deque (Double Ended Queue — rendu ends nundi insert/delete cheyachu).",
        why: "Different problems ki different queue behaviors kaavaali. CPU scheduling priority queues use chesthundi (important tasks first). Circular buffers audio/video streaming ki power isthayi. Deques sliding window problems laanti algorithms lo use avuthayi. Ye type select cheyaalo telusukovadam fundamental design skill.",
        example: "Simple Queue: Grocery store checkout line. Circular Queue: Restaurant lo lazy susan — food around and around thrigutundi, space waste avvadu. Priority Queue: ER waiting room — heart attack patient (high priority) cold unna patient kanna mundu choodthaaru, cold patient first vachina sare. Deque: Cards deck — top nundi leda bottom nundi draw cheyochu.",
        story: `**Naalu Types of Queues**

**1. Simple Queue (Linear Queue)**
Manamu study chesthunna basic queue. FIFO ni strictly follow avutundi. Problem: Rear array end ki reach ayina tarvata, front lo empty spots unna sare, enqueue cheyaleru. Manamu discuss chesina "False Overflow" ki idi lead avutundi.

**2. Circular Queue (Lazy Susan)**
Array end ni beginning ki modulo arithmetic use chesi connect chesthundi: \`rear = (rear + 1) % SIZE\`. Wasted space ni completely eliminate chesthundi.
- Restaurant lo lazy susan (rotating tray) ni think cheyandi. Plates circle lo around and around velthaayi. Oka side nundi plate theesina tarvata, veroka side nundi refill cheyochu.
- **Full condition:** \`(rear + 1) % SIZE == front\`
- **Empty condition:** \`front == -1\`

**3. Priority Queue (VIP Line)**
Strictly FIFO kaadu! Elements ki priority assign avuthundi, mariyu highest-priority element first ga dequeue avutundi, eppudu vachindo pattinchukokunda.
- ER waiting room ni think cheyandi: heart attack patient cough patient kanna mundu attention isthaaaru.
- **Implementation:** Arrays, linked lists, leda heaps use chesi cheyochu (heap most efficient — insert mariyu delete ki O(log n)).

**4. Deque (Double Ended Queue)**
RENDU ends nundi insertion mariyu deletion allow chesthundi — front mariyu rear.
- Idi generalized version: ye end use chesthaaro batti stack leda queue laaga act cheyagaladu.
- Rendu subtypes:
  - **Input Restricted:** Oka end lo insert, rendu ends nundi delete.
  - **Output Restricted:** Oka end nundi delete, rendu ends lo insert.`,
        revisionHook: "Simple = FIFO, space waste. Circular = FIFO, waste ledu. Priority = importance batti. Deque = rendu ends.",
        belAngle: {
            questionStyle: "Circular Queue ki Simple Queue kanna ye advantage undi?",
            answer: "Circular Queue dequeue operations valla vadilipettina empty slots ni Rear pointer ni modulo arithmetic use chesi beginning ki wrap chesi reuse chesthundi. Simple Queue aa slots ni waste chesthundi.",
            confusion: "Circular Queue FIFO principle ni change chesthundhi ani anukokandi. Idi inka FIFO — memory ni better ga manage chesthundi maatrame. 'Circular' part pointer management gurinchi, processing order change cheyadam gurinchi kaadu."
        }
    },
    '605': {
        title: 'Real World Applications & Queue vs Stack',
        definition: "Queues operating systems lo (CPU scheduling, disk scheduling), networking lo (packet routing, message queues), printing lo (print spooling), mariyu graph algorithms lo (BFS — Breadth First Search) extensively use avuthayi. Queues mariyu stacks madhya key difference enti ante queues items ni arrival order lo process chesthayi (FIFO), stacks most recent item ni first ga process chesthayi (LIFO).",
        why: "Real systems lo queues ekkada use avuthaayo telusukovadam mee own code lo vaatini eppudu apply cheyaalo recognize cheyadaniki help chesthundi. Queue vs Stack comparison most common interview questions lo okati — deenni deeply understand chesukovadam chaalaa logic errors nundi save chesthundi.",
        example: "Printer Queue: Meeru, Bob, mariyu Alice andaru 'Print' press chesthaaru. Printer jobs ni Queue lo hold chesi mee document first ga print chesthundi (meeru first click chesaaru), tarvata Bob, tarvata Alice. Music Playlist: Spotify lo 'Add to Queue' meeru add chesina order lo songs play chesthundi.",
        story: `**Real World lo Queues Ekkada Power Isthayi**

**1. Printer Queue**
Meeru, Bob, mariyu Alice andaru same time lo "Print" press chesthaaru. Printer oka saari oka document maatrame print cheyagaladu. So adi moodu jobs ni Queue lo petti order lo process chesthundi: mee document first (meeru first click chesaaru), tarvata Bob, tarvata Alice. Evvari document lost avvadu leda skip avvadu.

**2. Music Playlist**
Spotify lo "Add to Queue" click chesinappudu, song Rear lo enqueue avutundi. Songs meeru add chesina order lo play avuthayi — FIFO.

**3. CPU Task Scheduling**
Mee computer oka saari dozens of programs run chesthundi. OS prathi process ni queue lo petti order lo CPU time slice isthundi. Deenni Round Robin Scheduling antaaru (idi circular queue use chesthundi!).

**4. Breadth First Search (BFS)**
Graph traversal lo, BFS queue use chesi oka node yokka anni neighbors ni deeper ki velle mundu explore chesthundi. Idi nodes ni level by level visit chesthundi, anduke BFS unweighted graphs lo "shortest path" problems ki perfect.

**Queue vs Stack — Big Comparison**
| Feature | Stack | Queue |
|---------|-------|-------|
| Principle | LIFO | FIFO |
| Analogy | Plates pile | People line |
| Ends used | Okati (Top) | Rendu (Front & Rear) |
| Insert | Push (Top lo) | Enqueue (Rear lo) |
| Delete | Pop (Top nundi) | Dequeue (Front nundi) |
| Use cases | Undo, Recursion, DFS | Scheduling, BFS, Buffers |`,
        revisionHook: "Queue: Printer, BFS, CPU scheduling. Stack: Undo, DFS, Recursion. FIFO vs LIFO.",
        belAngle: {
            questionStyle: "BFS Queue enduku use chesthundi, Stack kaadu?",
            answer: "BFS nodes ni level by level explore chesthundi (first neighbors, tarvata vaati neighbors). Queue FIFO order lo process chesthundi, idi naturally ee level-by-level traversal isthundi. Stack use chesthe depth-first (DFS) behavior vasthundi.",
            confusion: "BFS ni DFS tho confuse cheyakandi. BFS = Queue (level-by-level). DFS = Stack (deep ga first velldam). Idi classic interview question."
        }
    },
    '606': {
        title: 'Summary, Pitfalls & Cheat Sheet',
        definition: "Queues fast, FIFO-ordered data structures — O(1) Enqueue mariyu Dequeue operations. Fixed-size scenarios ki array-backed circular queues use cheyandi, dynamic scenarios ki linked list queues use cheyandi. Naalu types untaayi: Simple, Circular, Priority, mariyu Deque.",
        why: "Technical interviews mariyu coding exams ki meeru remember pettukovalasina key takeaways ivi. Pitfalls ni memorize cheyandi — exam questions lo exactly ilage trick cheyaalani try chesthaaru.",
        example: "Cheat Sheet: FIFO, Front/Rear pointers, Enqueue O(1), Dequeue O(1), Circular Queue waste avoid chesthundi, Priority Queue = importance batti.",
        story: `**Queues Yokka Golden Rules**
1. **FIFO is the law.** First In, First Out. First ga vachina vyakthi first ga leave avuthaaru.
2. **Rendu pointers, rendu ends.** Front removal kosam, Rear insertion kosam. Stacks laaga kaadu — avi oka end maatrame use chesthayi.
3. **Speed.** Enqueue, Dequeue, mariyu Peek eppudu O(1) undaali. Mee queue operation O(n) teesukunthunte, emanna wrong undi.

**Common Traps (Trick Avvakandi!)**
- **Trap:** Rear nundi Dequeue cheyadaniki try cheyadam. Front nundi maatrame leave avvaali! Rear joining kosam maatrame.
- **Trap:** FIFO ni LIFO tho confuse cheyadam. FIFO = Queue. LIFO = Stack. Interview lo mix chesthe, ayipoyindi.
- **Trap:** Linear array queue forever work avuthundi ani assume cheyadam. Front mundu move avuthu untundi, venaka wasted space vaduluthundi. Konni enqueue/dequeue cycles tarvata, "False Overflow" hit avutundi — array full ga kanipistundi kani kaadu. Circular Queue use cheyandi!
- **Trap:** Underflow check cheyadam forget avvadam. Empty queue meeda dequeue call cheyadam crash ki wait chesthunna situation. Eppudu first check cheyandi!

**Interview Quick Tips:**
- "Process in order" annappudu → Queue gurinchi think cheyandi.
- "Undo" leda "backtrack" annappudu → Stack gurinchi think cheyandi.
- BFS = Queue. DFS = Stack. Ee oka question thousands of exams lo vachindi.`,
        revisionHook: "FIFO. Front & Rear. Enqueue O(1). Dequeue O(1). Circular Queue false overflow ni fix chesthundi.",
        belAngle: {
            questionStyle: "Linear array-based queue yokka biggest pitfall enti?",
            answer: "False Overflow — Rear pointer array end ki reach avutundi kani Front forward move ayyundi, reuse cheyaleni empty slots vadulutundi. Fix antee Circular Queue — modulo arithmetic tho.",
            confusion: "Anni queues space waste chesthayi ani assume cheyakandi. Linear array queues ki maatrame ee problem undi. Linked list queues mariyu circular array queues deenni gracefully handle chesthayi."
        }
    }
};
