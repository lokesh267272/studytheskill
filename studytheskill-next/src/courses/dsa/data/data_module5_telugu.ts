export const module5Telugu: Record<string, any> = {
    '501': {
        title: 'Stack ante enti? (Books Pile)',
        definition: "Stack ante oka linear data structure, idi Last In, First Out (LIFO) principle ni follow avutundi. Desk meeda pettina books stack laaga think cheyandi — meeru books ni top nundi maatrame add cheyagalaru leda remove cheyagalaru.",
        why: "Stacks state track cheyadaniki leda order reverse cheyadaniki chaalaa useful. Meeru vellina place ki exact gaa back ravvalsina prathi saari (browser lo 'Back' button leda text editor lo 'Undo' button laaga), meeru stack ni use chesthunnaru.",
        example: "Oka heavy textbooks pile ni imagine cheyandi. Meeru oka new book finish chesina tarvata, daanni pile top lo pedthaaru. Meeku read cheyadaniki book kaavalsthe, top lo unna book ni theestaaru. Bottom nundi book theeyalemu — pile padipothundi!",
        story: `**Books Stack Analogy**
Mee desk meeda oka heavy books pile ni imagine cheyandi.
1. Books okadaani meeda okati stack chesuntaaru.
2. New book add cheyaalante, adi top lo maatrame pettaali.
3. Book theeyaalante, top lo unna book ni maatrame theeyaali.
4. Paina unna anni books ni remove cheyyakunda bottom lo unna book ni access cheyalemu.

Computer science lo Stack exactly ilage work chesthundi.

**Core Principle: LIFO**
LIFO ante **L**ast **I**n, **F**irst **O**ut.
Pile lo meeru *last* ga pettina book, meeru *first* ga theese book avuthundi.

**Essential Terminology**
- **Top:** Stack lo unna highest item ni eppudu point chese pointer (leda tracker). Mee eyes top book meeda focus chesina laaga.
- **Push:** Stack Top ki new item add chese action (new book pettadam).
- **Pop:** Stack Top nundi item remove chese action (book theyadam).
- **Peek:** Top item ento just choodadam, kani remove cheyyakunda — just check cheyadam maatrame.`,
        revisionHook: "Stack = LIFO (Last In, First Out). Books Stack. Push = Add, Pop = Remove.",
        belAngle: {
            questionStyle: "Stack ye principle ni follow avutundi, mariyu daani meaning enti?",
            answer: "Stack LIFO principle (Last In, First Out) ni follow avutundi. Deeni meaning recently add chesina item first ga remove avutundi — pile nundi top book theesinattu.",
            confusion: "LIFO ni FIFO (First In, First Out) tho confuse cheyakandi. FIFO ante Queues (store lo line laaga). Stack eppudu LIFO maatrame."
        }
    },
    '502': {
        title: 'Operations & Error States',
        definition: "Stack operations anni 'Top' pointer ni manipulate cheyadam meeda based. Push oka element ni add chesthundi, pointer up ki move avuthundi. Pop element ni remove chesthundi, pointer down ki move avuthundi. Rendu critical error states untaayi: Overflow (full ga unnappudu push cheyadam) mariyu Underflow (empty ga unnappudu pop cheyadam).",
        why: "Ee errors ni understand chesukovadam safe code rayadaniki chaalaa important. Stack Overflow error mee full program ni crash chesthundi (infinite recursion laaga). Underflow ni properly handle cheyyakapothe undefined behavior leda crashes vasthaayi.",
        example: "Overflow: Mee desk meeda ceiling ki close ga books pile chesthunnaru. Inko book force gaa pettaalani try chesthe, pile collapse avuthundi. Underflow: Empty desk meeda nundi book theeyaalani try chesthe — emi dorakadu.",
        story: `**Push mariyu Pop Mechanics**

**Push cheyadam:**
New item ni push cheyadaniki:
1. First, space undo ledo check cheyandi. (Stack full ayyinda?)
2. Space unte, \`Top\` pointer ni oka step up ki move cheyandi.
3. \`Top\` point chesthunna place lo new item ni pettandi.

**Pop cheyadam:**
Item ni pop cheyadaniki:
1. First, items emi unnayo ledo check cheyandi. (Stack empty ga unda?)
2. Empty kaadante, \`Top\` lo unna item ni theeyandi.
3. \`Top\` pointer ni oka step down ki move cheyandi.

**Rendu Nightmare Scenarios**

**1. Stack Overflow 💥**
Fixed height unna bookshelf ni imagine cheyandi. Top shelf varaku books pile chesthune untaaru. Ippudu inko book force gaa pettaalani try chesthe? Pile collapse avuthundi!
Programming lo, oka array-based stack ki 100 items limit unte, 101st item ni \`push()\` cheyadaniki try chesthe **Stack Overflow Error** vasthundi. Real world lo deeni most common cause ante infinite recursion — oka function thanani thaanu computer memory finish ayye varaku call cheskuntune undadam.

**2. Stack Underflow 🕳️**
Mee desk meeda oka book kuda ledu ani imagine cheyandi. Book theeyaalani try chesthaaru — kani emi dorakadu.
Programming lo, stack lo 0 items unnappudu \`pop()\` call chesthe **Stack Underflow Error** vasthundi. Deeni meaning mee logic wrong ga undi — exist avvani daanni remove cheyadaniki try chesthunnaru.`,
        revisionHook: "Push = Top up, Pop = Top down. Overflow = Full lo Push cheyadam. Underflow = Empty lo Pop cheyadam.",
        belAngle: {
            questionStyle: "Stack Overflow error enduku vasthundi?",
            answer: "Already full ga unna stack meeda oka element ni push cheyadaniki try chesinappudu Stack Overflow vasthundi. Allocated memory limit ni exceed avuthundi.",
            confusion: "Overflow ni Underflow tho confuse cheyakandi. Overflow ante too much data (full lo push cheyadam). Underflow ante not enough data (empty lo pop cheyadam)."
        }
    },
    '503': {
        title: 'Implementation & Performance (Lopala Ela Panichesthundi)',
        definition: "Stack oka abstract concept (interface). Deenni inside lo Array leda Linked List use chesi build cheyachu. Rendu implementations Push mariyu Pop operations ki O(1) time complexity isthayi.",
        why: "Implementation choices ni understand chesukovadam mee applications ni optimize cheyadaniki help chesthundi. Arrays caching ki faster, kani fixed sizes untaayi. Linked lists per node ki koncham extra memory use chestaayi, kani resizing costs lekunda dynamically grow avvagalaru.",
        example: "Array Stack: Oka pill organizer box laanti — fixed number of slots. Use cheyadaniki fast, kani full ayithe new bigger box kaavaali. Linked List Stack: Oka paperclips chain laanti — extra paperclips unnantha varaku add chesthune undachu, kani prathi clip ki koncham extra wire (memory overhead) untundi.",
        story: `**Stack Build Cheyadaniki Rendu Ways**

**1. Array Method**
Elements ni hold cheyadaniki oka array use chesthaaru, mariyu top element yokka index ni track cheyadaniki \`top\` ane integer variable use chesthaaru.
- **Pros:** Fast, simple, great cache locality (CPU contiguous memory ni prefer chesthundi).
- **Cons:** Fixed size. Maximum size wrong ga guess chesthe, memory waste avuthundi leda Stack Overflow vasthundi. (Dynamic arrays deenni fix chesthayi kani sometimes O(n) resizing costs untaayi).

**2. Linked List Method**
\`push\` chesina prathi saari new Node create chesi, old 'top' ki point ayyela chesthaaru. Ippudu ee new Node ne \`top\` avuthundi.
- **Pros:** Dynamic size. Computer lo RAM unnantha varaku grow avvagalaru. Stack Overflow raadu (computer total memory finish ayithe thappa).
- **Cons:** Pointers kosam extra memory kaavaali. Memory scattered ga untundi, so cache performance arrays kanna koncham less.

**Performance (Time Complexity)**
Ela build chesina sare, Stacks vaati work ni chaalaa fast ga chesthayi.
- **Push**: O(1) Constant Time. (Just top lo pettadam — instant).
- **Pop**: O(1) Constant Time. (Just top nundi theyadam — instant).
- **Search**: O(n) Linear Time. (Bottom lo unna item find cheyadaniki anni pop cheyaali — stacks searching lo chaalaa weak!)`,
        revisionHook: "Push/Pop eppudu O(1). Array (fast, fixed) leda Linked List (dynamic, pointer overhead) tho build cheyandi.",
        belAngle: {
            questionStyle: "Stack meeda element ni push cheyadam yokka time complexity enti, mariyu enduku?",
            answer: "O(1) — endukante eppudu top pointer location daggarane insert chesthaaru. Existing elements ni ekkadiki shift cheyalsina need ledu.",
            confusion: "Stack operations ni general Array insertion tho confuse cheyakandi. Array middle lo insert cheyadam O(n), kani end/top lo push cheyadam O(1)."
        }
    },
    '504': {
        title: 'Real World Applications',
        definition: "Real software lo Stacks ni state tracking, syntax parsing, expression evaluation, mariyu most recent action ni first ga address cheyalsina prathi scenario lo heavily use chesthaaru.",
        why: "Stacks ni master chesthe, complex parsing problems solve cheyagalaru, compilers lo syntax verification handle cheyagalaru, function calls ni efficiently process cheyagalaru, mariyu undo/redo logic laanti common features build cheyagalaru.",
        example: "Mee browser yokka Back button gurinchi think cheyandi. Google, tarvata YouTube, tarvata Twitter visit chesinappudu — Twitter stack top lo untundi. Back press chesthe Twitter ni pop chesthe YouTube ki vastharu.",
        story: `Meeru daily life lo teliyakundane stacks ni use chese moodu powerful ways ni chooddam.

**1. Undo Button (Ctrl+Z)**
Word type chesina leda line draw chesina prathi saari, software aa action ni stack meeda PUSH chesthundi. "Undo" press chesinappudu, stack nundi most recent action POP chesi, daanini reverse chesthundi. Anduke Undo naturally time lo backward velthundi!

**2. Sequence Reverse Cheyadam (String Reversal)**
LIFO property valla, meeru stack loki order lo A, B, C push chesthe — pop chesinappudu reverse lo bayatiki vasthaayi: C, B, A. String leda data sequence reverse cheyadaniki idi easiest way.

**3. Balanced Parentheses (Compilers)**
Meeru \`{()[]}\` laanti code raasinappudu, closing bracket miss ayyindo ledo computer ki ela telustundi?
Stack use chesthundi!
- Opening bracket \`(\`, \`{\`, \`[\` kanipisthe prathi saari — PUSH chesthundi.
- Closing bracket \`)\`, \`}\`, \`]\` kanipisthe prathi saari — stack top ni POP chesi match avuthundho ledo check chesthundi.
End ki stack empty ga unte, syntax perfect. Lekapothe, Syntax Error vasthundi!`,
        revisionHook: "Undo functionality, String reversal, mariyu Parentheses balancing — anni Stack yokka LIFO property meeda depend avuthayi.",
        belAngle: {
            questionStyle: "Text editor lo 'Undo' feature stack ni ela use chesthundi?",
            answer: "Prathi action ni (letter type cheyadam leda word delete cheyadam laanti) stack meeda push chesthundi. Undo press chesinappudu, stack top nundi most recent action pop chesi reverse chesthundi.",
            confusion: "Undo ki array lo search chesthaaru ani anukokandi. Idi strictly sequential regression — stack deeniki perfect O(1) tool."
        }
    },
    '505': {
        title: 'Summary & Cheat Sheet',
        definition: "Stack ante oka fast, LIFO-ordered memory structure. O(1) Push mariyu Pop operations isthundi, backtracking mariyu syntax parsing kosam widely use chesthaaru.",
        why: "Technical interviews mariyu coding exams ki meeru remember pettukovalasina key takeaways ivi.",
        example: "Cheat Sheet: LIFO rule, Top pointer, Push = O(1), Pop = O(1), Search = O(n), Errors = Overflow/Underflow.",
        story: `Interviews lo common trap questions lo padakunda undataniki critical concepts ni review cheddaam.

**Stacks Yokka Golden Rules**
1. **LIFO is life.** Last In, First Out. Deenni eppudu forget cheyakandi.
2. **Bottom kanipinchadu.** TOP item tho maatrame interact avvagalaru. Middle item kaavaalante, daani paina unna anni items ni first pop cheyaali.
3. **Speed.** Push, Pop, mariyu Peek eppudu O(1) undaali. Meeru push ki O(n) theesukunna stack raasthe, meeru wrong ga chesaaru.

**Common Traps**
- **Trap:** Stack lo search cheyadam. Stacks intentionally ga search cheyadaniki design avvaledu. Mee algorithm lo oka item collection lo ekkadaina undo ani frequently check cheyaalsthe, stack wrong data structure.
- **Trap:** Top pointer update cheyadam forget avvadam. Array lo item add chesi \`top\` ni increment cheyadam forget ayithe, stack functionally broken avuthundi.
- **Trap:** Underflow kosam check cheyakapovadam. Empty stack meeda \`pop()\` call cheyadam oka rookie mistake — crashes ki reason avuthundi. Eppudu first stack empty undo ledo check cheyandi!`,
        revisionHook: "Cheat Sheet remember pettandi: LIFO, Top pointer, Push O(1), Pop O(1), Overflow/Underflow ni handle cheyandi.",
        belAngle: {
            questionStyle: "Stack lo oka specific value ni quickly search cheyagalara?",
            answer: "Ledu. Stack lo search cheyadam O(n) operation, endukante Top element ni maatrame access cheyagalaru. Kinda unna value find cheyadaniki anni elements pop cheyaalsuntundi.",
            confusion: "Stack oka array meeda build chesindhi ani, daaniki array yokka random-access O(1) benefits untaayi ani assume cheyakandi. Stack interface access ni top element ki maatrame restrict chesthundi."
        }
    }
};
