export const module4Telugu: Record<string, any> = {
    '401': {
        title: 'Linked List ante enti? (Scavenger Hunt)',
        definition: "Linked list ante oka linear data structure, ikkada elements (nodes) non-contiguous memory lo store avutaayi. Prathi node lo data mariyu next node ki oka pointer untundi — scavenger hunt laaga prathi clue next daani ki lead chestundi. Node ante fundamental building block: rendu pockets unna container — data mariyu pointer.",
        why: "Linked lists undo/redo stacks, browser history, mariyu playlists power chestaayi. Elements shift cheyyakunda frequent insertions/deletions kaavalsthe, arrays struggle avutaayi — linked lists shine avutaayi. Node structure artham chesukunte crucial, endukante prathi operation ee containers ni manipulate chestundi.",
        example: "Oka scavenger hunt imagine cheyandi: 'Oak tree daggara vellandi' → 'Rock kinda choodandi' → 'Mailbox check cheyandi'. Prathi clue (node) lo rendu parts untaayi: instruction (data) mariyu next ekkadiki vellalo (pointer). Clue 2 follow cheyyakunda clue 3 ki jump cheyalemu. Ade sequential access.",
        story: `**Scavenger Hunt Analogy**
Prathi clue (node) lo rendu parts untaayi: instruction (data) mariyu next ekkadiki vellalo (pointer). Clue 3 ekkada undo clue 2 reach ayithe kaani teliyadu.

**Node: Two-Pocket Design**
Node ni oka backpack laaga anukondi, rendu pockets tho:
- **Pocket 1 (Data):** Meeru store chesthunna actual value (integer, string, object, etc.)
- **Pocket 2 (Pointer):** Next node yokka memory address (leda last node ayithe NULL)

**Non-Contiguous Memory**
Arrays laaga kaadu (street lo houses), nodes memory lo ekkadaina undachu. Pointer ye only link. Pedda empty block avasaram ledu — scattered free space use cheyachu.

**Memory Allocation**
Nodes heap (dynamic memory) lo untaayi. Arrays laaga kaadu, space mundu reserve cheyyalsi raledu. Prathi node on-demand ga \`malloc\` (C) leda \`new\` (C++/Java) tho create avutundi.

**NULL Sentinel**
Last node pointer NULL — idi mee stop sign. Traverse chesthunnappudu, \`temp != NULL\` check cheyadam crashes prevent chestundi mariyu list end ni mark chestundi.

**Size Calculation**
Node size = sizeof(data) + sizeof(pointer). 64-bit system lo, pointer 8 bytes. Kaabatti int (4 bytes) store chese node total 12 bytes teesukuntundi — 4 data ki, 8 pointer ki.

**Trade-off**
Meeku gain avutundi: head lo easy insert/delete (O(1)). Meeku lose avutundi: random access. Node 5 reach avvataniki 1→2→3→4→5 traverse cheyaali.`,
        revisionHook: "Linked List = Nodes + Pointers. Node = Data + Next Pointer. Contiguous block ledu. Access O(n), Head lo Insert O(1).",
        belAngle: {
            questionStyle: "Linked list memory lo array nundi ela different, mariyu node lo emi untundi?",
            answer: "Linked list non-contiguous memory use chestundi — nodes ekkadaina undachu. Arrays ki contiguous blocks kaavaali. Prathi node lo data mariyu next node ki pointer untundi. Pointer next node yokka memory address (location) store chestundi, value kaadu.",
            confusion: "'Dynamic size' ni 'random access' tho confuse cheyakandi. Linked lists easily grow avutaayi kani index i ki jump cheyalemu — traverse cheyaali. Pointer (address) ni data (value) tho confuse cheyakandi. Pointer next node EKKADA undo cheptundi, EEMI undo kaadu."
        }
    },
    '402': {
        title: 'Memory: Ocean lo Islands',
        definition: "Linked lists non-contiguous memory use chestaayi — nodes ocean lo islands laaga scattered gaa untaayi, pointers (boats) dwaaraa maatrame connected. Arrays laaga kaadu (street lo houses), nodes memory lo free unna ekkadaina undachu.",
        why: "Ee design fragmented memory ni efficiently use cheyyataniki allow chestundi. Arrays ki oka pedda empty block kaavaali, kani linked lists tiny scattered pieces use cheyagalaru. Anduke dynamic allocation baaga work chestundi.",
        example: "Arrays ante Main Street lo houses row — andaru neighbors, walk cheyadam easy. Linked lists ante islands — vaati madhya travel cheyadaniki boat (pointer) kaavaali. Island 1 coast daggara, Island 2 ocean madhya lo, Island 3 malli shore daggara undachu.",
        story: `**Memory Landscape**
Nodes dynamically create chesthunnappudu, operating system free memory slots kanukuntundi — ekkada unna sare. Node 1 address 1000 lo, Node 2 address 5000 lo, Node 3 address 2000 lo undachu. Pattern ledu, neighbors avvalsina avasaram ledu.

**Idi Enduku Important**
- **Fragmented Memory Friendly:** RAM lo small gaps unte (ikkada 100 bytes, akkada 200 bytes), arrays use cheyalemu. Linked lists cheyagalaru!
- **Reallocation Ledu:** Node add cheyadam existing nodes move cheyyalsina avasaram ledu. Ekkadaina free spot kanukkondi, link cheyandi.
- **Cache Performance Trade-off:** Arrays cache-friendly (neighbors together load avutaayi). Linked lists kaadu — islands madhya jumping CPUs ki slow.

**Pointer Bridge**
Island A nundi Island B ki velladam pointer dwaaraa maatrame. Pointer lose ayithe? Meeru stranded. Anduke pointer manipulation critical — oka wrong assignment chain break chestundi.`,
        revisionHook: "Linked Lists = Islands (non-contiguous). Arrays = Street (contiguous).",
        belAngle: {
            questionStyle: "Linked lists fragmented memory ni enduku efficiently use cheyagalaru?",
            answer: "Nodes neighbors avvalsina avasaram ledu kaabatti. Prathi node free space unna ekkadaina allocate cheyachu, pointers connect chestaayi. Arrays ki oka contiguous block kaavaali.",
            confusion: "'Scattered = inefficient' ani anukokandi. Scattered ante arrays waste chese small memory gaps use cheyagalaru. Trade-off slower cache performance, memory waste kaadu."
        }
    },
    '403': {
        title: 'Linked Lists Rukaalu (Types)',
        definition: "Moodu main types untaayi: Singly Linked List (one-way, forward only), Doubly Linked List (two-way, forward mariyu backward), mariyu Circular Linked List (end start ki malli connect avutundi, loop form avutundi).",
        why: "Prathi type different problems solve chestundi. Singly one-way traversal ki memory-efficient. Doubly backward navigation enable chestundi (browser history laaga). Circular round-robin scheduling leda rotating buffers ki perfect.",
        example: "Singly ante one-way street — forward maatrame vellagalaru. Doubly ante two-way street, back button tho. Circular ante roundabout — circles lo velluthuune untaaru.",
        story: `**1. Singly Linked List (One-Way Street)**
Prathi node lo OKA pointer untundi: \`next\`. Forward maatrame move avvagalaru. Back vellataniki head nundi malli start cheyaali.
- **Memory:** Most efficient (node ki 1 pointer)
- **Use Cases:** Stacks, simple queues, forward maatrame traverse chesthunnappudu
- **Limitation:** Start nundi malli begin cheyyakunda backward traversal ledu

**2. Doubly Linked List (Two-Way Street)**
Prathi node lo RENDU pointers untaayi: \`next\` (forward) mariyu \`prev\` (backward). Rendu directions lo navigate cheyagalaru.
- **Memory:** Less efficient (node ki 2 pointers = double overhead)
- **Use Cases:** Browser history (back/forward buttons), undo/redo systems, bidirectional traversal kaavalsthe
- **Advantage:** Pointer unte O(1) lo node delete cheyachu (previous kanukkovadam ki traverse avasaram ledu)

**3. Circular Linked List (The Loop)**
Last node yokka \`next\` head (leda first node) ki point chestundi. End lo NULL ledu — adi circle.
- **Memory:** Singly/doubly tho same (last pointer maatrame maarutundi)
- **Use Cases:** Round-robin scheduling, rotating buffers, elements lo infinitely cycle cheyaalsthe
- **Trick:** Traversal ki stop condition kaavaali (start ki return ayyaaro check) instead of NULL check`,
        revisionHook: "Singly = 1 pointer. Doubly = 2 pointers. Circular = loop (end lo NULL ledu).",
        belAngle: {
            questionStyle: "Singly linked list kante doubly linked list eppudu use cheyaali?",
            answer: "Backward traversal kaavalsthe (browser back button laaga) leda node ki pointer unte O(1) time lo delete cheyaalsthe. Ledante, singly more memory-efficient.",
            confusion: "'Just because' ani doubly use cheyakandi. Extra pointer memory cost chestundi. Actually backward navigation leda traversal lekundaa O(1) deletion kaavalsthe maatrame use cheyandi."
        }
    },
    '404': {
        title: 'Operations: Pointer Magic',
        definition: "Linked list operations pointers ni manipulate chesthaayi — nodes insert, delete, mariyu traverse cheyadaniki. Key ante pointers connections ela break mariyu reform avutaayo artham chesukovadam — chain rearrange cheyadam laaga links ela connect avutaayo change cheyadam.",
        why: "Pointer manipulation master cheyadam linked lists ki essential. Arrays lo elements shift chestaam, kani linked lists lo pointers redirect chestaam. Idi head lo insertions/deletions extremely fast chestundi (O(1)).",
        example: "Head lo inserting ante line lo front lo cut cheyadam laaga — new person ni old first person ki point cheyamani cheppi, 'head' marker update cheyandi. Inka evvaru move avvalsina avasaram ledu!",
        story: `**Traversal: Chain Follow Cheyadam**
Prathi node visit cheyadaniki, \`head\` nundi start chesi pointers follow cheyandi:
\`\`\`
temp = head;
while (temp != NULL) {
    // temp->data tho emaina cheyandi
    temp = temp->next;  // Next node ki move
}
\`\`\`
Magic enti ante \`temp = temp->next\` — idi node ni move cheyyadu, mee reference ni next node address ki point chestundi.

**Head lo Insertion: O(1)**
1. New node create cheyandi
2. New node yokka \`next\` ni current head ki set cheyandi
3. Head ni new node ki update cheyandi
Traversal avasaram ledu — instant!

**Tail lo Insertion: O(n)**
Last node (pointer NULL unna daani) kanukkovadam ki traverse cheyaali, tarvata link cheyandi. Anduke tail insertion slow.

**Deletion: Pointer Dance**
Node delete cheyadaniki, previous node yokka \`next\` pointer ni deleted node skip chesi update cheyaali. Singly linked lists lo, traversal time lo previous node track cheyaali.`,
        revisionHook: "Head lo Insert = O(1). Tail lo Insert = O(n). Traversal = NULL varaku pointers follow cheyandi.",
        belAngle: {
            questionStyle: "Linked list beginning lo node insert cheyadam yokka time complexity enti?",
            answer: "O(1) — constant time. Node create chesi, daani next ni head ki set chesi, head update cheyandi. Traversal avasaram ledu.",
            confusion: "'Beginning lo insert' ni 'position i lo insert' tho confuse cheyakandi. Beginning O(1), kani position i lo insert cheyadaniki mundu i nodes traverse cheyaali, worst case lo O(i) leda O(n) avutundi."
        }
    },
    '405': {
        title: 'Complexity Analysis: Time & Space',
        definition: "Time complexity operations list size tho ela scale avutaayo measure chestundi. Linked lists head operations lo excel avutaayi (O(1)) kani access/search ki traversal kaavaali (O(n)). Space complexity n nodes ki O(n), kani prathi node ki extra memory pointers kosam kaavaali — arrays pay cheyyani 'hidden tax'.",
        why: "Complexity artham chesthe right data structure choose cheyagalaru. Frequent head insertions kaavalsthe, linked lists win. Random access kaavalsthe, arrays win. Space overhead small data types ki matters — 100 integers store cheyadam pointer overhead valla arrays kante 3x more memory teesukuntundi.",
        example: "Time: 5th element access — Arrays directly jump (O(1)). Linked lists 5 nodes traverse cheyaali (O(n)). Kani front lo insert — Arrays andarnee shift (O(n)), linked lists rendu pointers update (O(1)). Space: 100 integers Array = 400 bytes. Linked list = 1200 bytes (400 data + 800 pointers).",
        story: `**Time Complexity**

**Access / Search: O(n)**
Index i ki jump cheyalemu. Head nundi start chesi i nodes traverse cheyaali. Worst case: element end lo undi leda kanapadaledu = n steps.

**Head lo Insert: O(1)**
Golden operation! Traversal avasaram ledu. Node create cheyandi, link cheyandi, head update cheyandi. Moodu pointer assignments, eppudu constant time.

**Tail lo Insert: O(n)**
Last node (NULL ki point chestuunna) kanukkovadam ki traverse cheyaali. Tarvata link cheyandi. Anduke \`tail\` pointer maintain cheyadam help chestundi — tail insertion kuda O(1) chestundi.

**Position i lo Insert: O(i) leda O(n)**
Position i reach avvataniki i nodes traverse cheyaali, tarvata insert. Worst case (i = n) O(n).

**Head lo Delete: O(1)**
Head ni head->next ki move cheyandi. Old head free cheyandi. Traversal ledu.

**Tail lo Delete: O(n)**
Second-to-last node kanukkondi, daani pointer NULL ki update cheyandi. Idi traversal require chestundi. \`tail\` pointer help chestundi kani deletion ki inka previous node kaavaali.

**Position i lo Delete: O(i) leda O(n)**
Position i ki traverse cheyandi, previous node pointer update cheyandi. Worst case O(n).

**Space Complexity**

**Memory Breakdown**
Integers store chese singly linked list ki:
- Prathi integer: 4 bytes (data)
- Prathi pointer: 8 bytes (64-bit systems lo)
- **Total per node: 12 bytes**

100 nodes ki: Total 1200 bytes (400 data + 800 pointers)

**Array Comparison**
100 integers array: Total 400 bytes. Pointers avasaram ledu endukante elements neighbors — computer addresses mathematically calculate chestundi.

**Overhead Eppudu Hurt Chestundi**
- Small data types (int, char): Overhead significant (8-byte pointer vs 4-byte int = 2x)
- Large data types (objects, structs): Overhead negligible (8-byte pointer vs 100-byte object = 8%)

**Doubly Linked Lists**
Inka worse! Node ki rendu pointers = 16 bytes overhead. 100 nodes = 400 data + 1600 pointers = total 2000 bytes.

**Trade-off**
Dynamic size mariyu easy insertion/deletion flexibility kosam extra memory pay chestaam. Konni saarlu worth it, konni saarlu arrays better.`,
        revisionHook: "Time: Access/Search = O(n). Head lo Insert/Delete = O(1). Tail lo Insert/Delete = O(n). Space: O(n) + pointer overhead.",
        belAngle: {
            questionStyle: "Last node delete cheyadam yokka time complexity enti, mariyu space complexity overhead enduku include chestundi?",
            answer: "Tail lo delete O(n) — second-to-last node kanukkovadam ki traverse cheyaali. Space O(n) kani pointer overhead tho — prathi node ki pointers kosam extra memory kaavaali (64-bit systems lo pointer ki 8 bytes), small data types ki arrays kante less memory-efficient.",
            confusion: "'Last node delete' ni 'first node delete' tho confuse cheyakandi. First O(1), last O(n). Pointer overhead kuda marchipokandi! Space O(n) kani constant factor arrays kante higher, pointer storage valla."
        }
    },
    '406': {
        title: 'Eppudu Use Cheyaali: Linked List vs Array',
        definition: "Arrays random access (O(1)) mariyu cache performance lo excel avutaayi kani middle lo insertions/deletions tho struggle (O(n)). Linked lists head insertions/deletions (O(1)) mariyu dynamic size lo excel avutaayi kani access ki traversal kaavaali (O(n)). Ee trade-offs artham chesthe right structure choose cheyagalaru.",
        why: "Right structure choose cheyadam performance bottlenecks prevent chestundi. Index dwaaraa fast lookups kaavalsthe? Arrays use cheyandi. Beginning lo frequent insertions kaavalsthe? Linked lists use cheyandi. Pros mariyu cons artham chesthe informed decisions cheyagalaru — linked lists ekkada padite akkada use cheyakandi, vaati strengths matter ayye chota use cheyandi.",
        example: "Arrays ante train laaga — cars rigidly connected, car 10 ki jump easy, kani middle lo car add cheyadaniki anni unhook cheyaali. Linked lists ante convoy laaga — vehicles okkari venta okkaru follow avutaayi, vehicle 10 kanukkovadam hard (andariki radio cheyaali), kani ekkadaina vehicle add cheyadam easy, just evaru evarni follow avvalo update cheyandi.",
        story: `**Showdown: Arrays vs Linked Lists**

**Random Access: Arrays Win**
Arrays: \`arr[1000]\` = instant (O(1)). Address calculate cheyandi, akkadiki jump.
Linked Lists: 1000 nodes traverse cheyaali (O(n)). Direct access ledu.

**Head lo Insertion: Linked Lists Win**
Arrays: Anni n elements right ki shift (O(n)).
Linked Lists: Rendu pointers update (O(1)).

**Memory Efficiency: Arrays Win (Usually)**
Arrays: Just data, overhead ledu.
Linked Lists: Data + pointers. Small data types ki, pointers data kante pedda undachu.

**Cache Performance: Arrays Win**
Arrays: Neighbors together CPU cache lo load avutaayi = faster.
Linked Lists: Scattered memory = cache misses = slower.

**Dynamic Size: Linked Lists Win**
Arrays: Fixed size (mostly). Inka kaavalsthe? Reallocate chesi copy cheyandi.
Linked Lists: Oka node chusthoo grow avutundi, reallocation avasaram ledu.

**Linked Lists Pros ✅**

**1. Dynamic Size**
Avasaram anusaaranga grow mariyu shrink avutundi. Mundu allocate cheyyalsina leda size guess cheyalsina avasaram ledu. Unpredictable data ki perfect.

**2. Efficient Head Operations**
Head lo insert/delete O(1). Idi linked lists ni stacks (LIFO) mariyu queues (tail pointer tho FIFO) ki perfect chestundi.

**3. Shifting Ledu**
Insert/delete lo other elements move avvalsina avasaram ledu. Just pointers update. Large datasets ki idi huge.

**4. Fragmented RAM ki Memory Efficiency**
Arrays touch cheyaleni scattered free memory use cheyagalaru.

**Linked Lists Cons ❌**

**1. Random Access Ledu**
Index i ki jump cheyalemu. Head nundi traverse cheyaali. O(n) access time.

**2. Extra Memory Overhead**
Pointers space teesukuntaayi. Small data types ki, ee overhead significant (sometimes 2-3x more memory arrays kante).

**3. Poor Cache Performance**
Memory lo scattered nodes = cache misses = sequential access ki arrays kante slower.

**4. Complex Code**
Pointer manipulation error-prone. Oka wrong assignment chain break chestundi.

**Eppudu Eedi Use Cheyaali**
- **Arrays:** Random access kaavalsthe, fixed/mostly-fixed size, cache performance matters
- **Linked Lists:** Head lo frequent insertions/deletions, dynamic size, random access avasaram ledu`,
        revisionHook: "Array: Fast access O(1), slow insert O(n). Linked List: Slow access O(n), head lo fast insert O(1). Pros: Dynamic size, O(1) head ops. Cons: Random access ledu, pointer overhead.",
        belAngle: {
            questionStyle: "Array kante linked list eppudu prefer cheyaali, mariyu main disadvantages enti?",
            answer: "Beginning lo frequent insertions/deletions kaavalsthe (O(1) vs O(n)), reallocation lekundaa dynamic size, leda random access avasaram ledante linked lists use cheyandi. Main disadvantages: random access ledu (O(1) badulu O(n)), pointers ki extra memory overhead, mariyu poor cache performance.",
            confusion: "'Just because' ani linked lists choose cheyakandi. Random access leda cache performance kaavalsthe, arrays better. Linked lists head operations mariyu dynamic growth lo excel avutaayi, kani access speed mariyu memory efficiency sacrifice avutaayi."
        }
    },
    '407': {
        title: 'Summary: Pitfalls & Quick Reference',
        definition: "Common mistakes lo O(1) access assume cheyadam, NULL checks marchipovadam (crashes ki lead avutundi), deletion time pointers lose cheyadam, mariyu edge cases handle cheyyakapovadam untaayi. Quick reference key facts recall cheyataniki help chestundi: Linked lists non-contiguous memory use chestaayi, access O(n), head operations O(1), space O(n) pointer overhead tho.",
        why: "Ee traps bugs, crashes, mariyu memory leaks cause chestaayi. Vaatini artham chesthe debugging hours prevent avutaayi mariyu defensive programming habits nerchukuntaaru. Cheat sheet exams mariyu interviews lo key facts recall cheyataniki help chestundi — ee patterns memorize cheyandi, prathi linked list problem lo vastuundi.",
        example: "Trap: node NULL oo kaado check cheyyakunda node->data access. Result: Segmentation fault crash. Truth: Pointers dereference cheyyamundu eppudu NULL check cheyandi. Quick Reference: Nodes + Pointers = Chain. Head = Start. NULL = End. O(1) head ops, O(n) everything else.",
        story: `**Common Traps Avoid Cheyandi**

**Trap 1: Random Access O(1) Ani Assume Cheyadam**
Chaalaa beginners \`list[5]\` arrays laaga work avutundi ani anukuntaaru. Avvadu! Traverse cheyaali. Ee misconception O(n) possible ayinappudu O(n²) algorithms raayadam ki lead avutundi.

**Trap 2: NULL Pointer Crash**
\`temp == NULL\` ayinappudu \`temp->data\` access cheyadam mee program crash chestundi. Eppudu check cheyandi:
\`\`\`
while (temp != NULL) {  // Mundu CHECK cheyandi
    // Ippudu safe ga temp->data access cheyachu
    temp = temp->next;
}
\`\`\`

**Trap 3: Deletion Time Chain Lose Cheyadam**
Node delete chesthunnappudu, memory free cheyyaka MUNDU previous node pointer update cheyaali. Ledante, list ki migitaa connection lose avutundi.

**Trap 4: Empty Lists Handle Cheyyakapovadam**
Head NULL ayithe? Mee traversal loop idi gracefully handle cheyaali. Operations ki mundu eppudu \`if (head == NULL)\` check cheyandi.

**Trap 5: Memory Leaks**
Prathi \`malloc\` ki \`free\` kaavaali. Deleted nodes free cheyadam marchipoyithe memory leaks cause avutaayi. Long-running programs lo, idi system crash chestundi.

**Trap 6: Head Update Cheyyakunda Modify Cheyadam**
Head lo insert/delete chesthunnappudu, \`head\` pointer update cheyadam remember cheyandi. Idi marchipoyithe mee new node list lo part kaadu.

**Quick Reference Cheat Sheet**

**Core Formula**
Linked List = Nodes collection
Node = Data + Next Pointer
Last Node → NULL (circular tappa)

**Complexity Cheat Sheet**
- Access/Search: O(n) — traverse cheyaali
- Head lo Insert: O(1) — just pointers update
- Tail lo Insert: O(n) — last node kanukkovaali
- Head lo Delete: O(1) — just head update
- Tail lo Delete: O(n) — second-to-last kanukkovaali
- Space: O(n) + pointer overhead

**Common Patterns**

**Traversal Pattern:**
\`\`\`
Node* temp = head;
while (temp != NULL) {
    // temp->data process cheyandi
    temp = temp->next;
}
\`\`\`

**Head lo Insert Pattern:**
\`\`\`
Node* newNode = createNode(data);
newNode->next = head;
head = newNode;
\`\`\`

**Head lo Delete Pattern:**
\`\`\`
if (head != NULL) {
    Node* toDelete = head;
    head = head->next;
    free(toDelete);
}
\`\`\`

**Key Reminders**
- Dereference cheyyaka mundu eppudu NULL check cheyandi
- Memory free cheyyaka MUNDU pointers update cheyandi
- Empty list: head == NULL
- Single node: head->next == NULL`,
        revisionHook: "Eppudu NULL check cheyandi. O(1) access assume cheyakandi. Memory free cheyyaka mundu pointers update cheyandi. LL = Nodes + Pointers. Access O(n), Head Ops O(1), Space O(n)+overhead.",
        belAngle: {
            questionStyle: "Node NULL ayinappudu node->data access chesthe emi avutundi, mariyu length kanukkovadam yokka time complexity enti?",
            answer: "NULL access cheyadam segmentation fault (crash) cause chestundi — memory address 0 (NULL) access cheyadam try chesthunnaru, idi invalid. Dereference cheyyaka mundu eppudu NULL check cheyandi. Length O(n) — head nundi NULL varaku traverse chesi, nodes count cheyaali. Prathi node visit cheyyakunda length teliyadu.",
            confusion: "NULL ante 'empty data' kaadu — 'node exist avvadu' ani artham. Exist avvani node yokka data access cheyalemu. 'Length kanukkovadam' ni 'index dwaaraa access' tho confuse cheyakandi. Rendu traversal require chestaayi mariyu O(n). Arrays length separately store chestaayi, linked lists cheyyavu."
        }
    }
};
