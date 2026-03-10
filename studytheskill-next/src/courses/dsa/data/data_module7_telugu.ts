export const module7Telugu: Record<string, any> = {
    '701': {
        title: 'Trees ki Introduction (Family Tree Analogy)',
        definition: "Tree ante oka non-linear, hierarchical data structure, idi nodes mariyu edges tho connect avutundi. Arrays leda linked lists laaga linear sequences kaavu — tree family tree leda organizational chart laaga branch avutundi.",
        why: "Trees computer science ki fundamental. File systems (folders lo folders), HTML DOM structures (nested HTML elements), database indexing (B-trees), expression parsing (syntax trees), mariyu decision-making algorithms (decision trees) anni trees use chesthayi. Hierarchical relationships represent cheyaali leda fast searching kaavaali ante, trees answer.",
        example: "Mee computer file system ni imagine cheyandi. Root folder (C:) undi, daani lo 'Documents' mariyu 'Pictures' folders untaayi. 'Documents' lo 'Projects' mariyu 'Reports' untaayi. Ee nested, branching structure exactly oka tree. Deenni simple array leda linked list tho efficiently represent cheyaleru.",
        story: `Deenni ground up nundi build cheddaam.

**Family Tree Analogy**
Oka family tree ni picture cheyandi. Top lo grandparent (Root) untaaru. Vaalla kindha children (nodes) untaaru. Prathi child ki vaalla own children (more nodes) untaayi, branches create avuthayi. Array/linked list laaga line lo undadam kaadu — ee structure multiple directions lo branch avutundi.

**"Tree" enduku antaaru?**
Real tree ki trunk (Root), branches (edges), mariyu leaves (leaf nodes) untaayi. Computer science tree inverted — root top lo untundi, branches downward grow avuthayi. Kani branching, hierarchical nature same.

**Core Characteristics**
1. **Non-Linear:** Arrays lo index 0 nundi n varaku sequentially velladam laaga kaadu, trees lo multiple paths untaayi. Root → Left Child → Left Grandchild, leda Root → Right Child → Right Grandchild ki vellochchu.
2. **Hierarchical:** Clear parent-child relationship untundi. Prathi node ki (Root thappa) exactly oka parent untundi, kani multiple children undochu.
3. **No Cycles:** Graphs laaga kaadu, trees lo cycles undavu. Node A → Node B → Node C → back to Node A ki vellaleru. Idi trees ni simpler chesi efficient algorithms enable chesthundi.

**Essential Components**
- **Node:** Data mariyu children ki references contain chese single element.
- **Edge:** Parent mariyu child node madhya connection.
- **Root:** Parent leni topmost node.
- **Leaf:** Children leni node (branches yokka endpoints).
- **Subtree:** Any node mariyu daani descendants andarini kalipe subtree.

**Tree vs Linear Structures**
Arrays mariyu Linked Lists single-file line laanti — elements ni oka tarvata oka process chesthaaru. Trees company org chart laanti — different departments (branches) ni independently explore cheyochu, mariyu structure real-world hierarchies ni reflect chesthundi.`,
        revisionHook: "Tree = Non-linear, Hierarchical. Root top lo, branches downward. Prathi node ki oka parent (Root thappa). File systems, DOM, searching ki use avutundi.",
        belAngle: {
            questionStyle: "Tree ni arrays mariyu linked lists nundi different chese vishayam enti?",
            answer: "Trees non-linear mariyu hierarchical. Arrays/linked lists linear sequences, kani trees parent-child relationships tho branch avuthayi, root nundi leaves ki multiple paths allow chesthayi. Idi hierarchical data represent cheyadaniki perfect — file systems leda HTML DOM laanti.",
            confusion: "Trees ni graphs tho confuse cheyakandi. Trees oka special type of graph — no cycles mariyu any two nodes madhya exactly one path untundi. Inka, trees kevalaam searching kosame kaadu — any hierarchical structure represent cheyadaniki fundamental."
        }
    },
    '702': {
        title: 'Basic Tree Terminology',
        definition: "Tree terminology tree lo nodes yokka relationships mariyu properties describe cheyadaniki precise language provide chesthundi. Key terms: Root, Leaf, Parent, Child, Sibling, Height, Depth, Level, mariyu Degree.",
        why: "Tree terminology understand cheyyadam tree algorithms gurinchi communicate cheyadaniki, complexity analyze cheyadaniki, mariyu tree operations implement cheyadaniki essential. Precise terminology lekundaa, 'left subtree height' leda 'depth 3 lo unna nodes' laanti tree properties discuss cheyaleru.",
        example: "Company org chart ni think cheyandi. CEO Root. CEO ki report chese Managers Level 1 lo untaaru. Managers ki report chese Employees Level 2 lo untaaru. Direct reports leni employee Leaf. Same manager ki report chese iddaru employees Siblings. CEO nundi deepest employee varaku unna levels count Height.",
        story: `**Trees Yokka Language**

**Essential Terms**

**Root:** Parent leni topmost node. Prathi tree ki exactly oka root untundi. Company CEO leda directory lo main folder laanti.

**Node:** Tree lo data contain chese any element. Root, internal node, leda Leaf avvochu.

**Parent:** Children unna node. Hierarchy lo veroka node ki directly paina unna node.

**Child:** Parent kindha directly unna node. Node ki zero, one, leda multiple children undochu.

**Sibling:** Same parent share chese nodes. Family tree lo brothers mariyu sisters laanti.

**Leaf (External Node):** Children leni node. Branches yokka endpoints. File system lo files leaves; folders internal nodes.

**Internal Node:** At least oka child unna node. Leaf kaadu.

**Edge:** Parent mariyu child node madhya connection. Relationship represent chesthundi.

**Path:** Edges tho connect ayyina nodes sequence. Root nundi any node ki exactly one path untundi.

**Ancestor:** Root nundi given node varaku unna path lo unna any node (node itself tho sahaa).

**Descendant:** Given node lo root ayyina subtree lo unna any node (node itself tho sahaa).

**Height of a Node:** Aa node nundi leaf ki unna longest path. Leaf height 0.

**Height of a Tree:** Root node yokka height. Root nundi any leaf ki unna longest path.

**Depth of a Node:** Root nundi aa node ki unna edges count. Root Depth 0.

**Level:** Same depth lo unna nodes andaru. Root Level 0 lo, children Level 1 lo, etc.

**Degree of a Node:** Aa node ki unna children count.

**Degree of a Tree:** Tree lo any node yokka maximum degree.

**Subtree:** Any node mariyu daani descendants andaru oka subtree form chesthaaru.

**Height vs Depth enduku?**
- **Height:** Node nundi downward measure avutundi (entha deep ki vellochchu?)
- **Depth:** Root nundi upward measure avutundi (top nundi entha dooram?)
- Root ki: Height = Tree Height, Depth = 0
- Leaf ki: Height = 0, Depth = Tree Height`,
        revisionHook: "Root=top, Leaf=children levu, Height=downward (longest path), Depth=upward (Root nundi), Siblings=same parent.",
        belAngle: {
            questionStyle: "Node yokka height mariyu depth madhya difference enti?",
            answer: "Height ante node nundi downward measure avutundi (aa node nundi leaf ki longest path). Depth ante Root nundi upward measure avutundi (Root nundi aa node ki edges count). Root ki, height tree height ki equal mariyu depth 0. Leaf ki, height 0 mariyu depth tree height ki equal.",
            confusion: "Height ni depth tho confuse cheyakandi. Height DOWN velthundi (node nundi deepest leaf ki). Depth UP velthundi (Root nundi node ki). Remember: Root Height = Tree Height, kani Root Depth = 0."
        }
    },
    '703': {
        title: 'Binary Tree (Two-Choice Constraint)',
        definition: "Binary Tree ante prathi node ki at most 2 children undochu, typically Left Child mariyu Right Child ani pilustharu. Ee constraint algorithms ni simplify chesi efficient implementations enable chesthundi.",
        why: "Binary trees chaalaa advanced data structures ki foundation. Binary Search Trees (BSTs) O(log n) searching enable chesthayi. Heaps efficient priority queues enable chesthayi. Expression trees mathematical expressions parse chesthayi. 'At most 2 children' constraint algorithms ni simpler mariyu more efficient chesthundi.",
        example: "Decision tree ni think cheyandi: 'Varsham padthunda?' YES ayithe, left ki vellandi (umbrella teesukellandi). NO ayithe, right ki vellandi (umbrella avasaram ledu). Prathi question ki at most 2 answers untaayi, binary tree create avutundi. Binary trees exactly ila work avuthayi — prathi node at most 2 paths lo branch avutundi.",
        story: `**Two-Choice Rule**

**Deenni Binary chese vishayam enti?**
Binary tree oka simple kani powerful constraint enforce chesthundi: prathi node ki **at most 2 children** undochu. Exactly 2 kaadu, unlimited kaadu — at most 2.

Ee antae:
- Node ki 0 children undochu (Leaf)
- Node ki 1 child undochu (Left only, leda Right only)
- Node ki 2 children undochu (Left mariyu Right rendu)
- Node ki 3 leda more children UNDAVU

**"Left" mariyu "Right" enduku?**
Children ki Left mariyu Right ani names pettadam order establish cheyadaniki. Ee ordering crucial:
- Binary Search Tree lo, Left < Root < Right
- Traversals lo, Left ni Right kanna mundu process chesthaamu
- Algorithms ki order matters

**Structure**
Prathi node lo untundi:
- **Data:** Node lo store ayyina value
- **Left pointer:** Left child ki reference (left child lekapothe NULL)
- **Right pointer:** Right child ki reference (right child lekapothe NULL)

**Binary Trees Enduku Important**
1. **Simplicity:** Node ki at most 2 choices unte algorithms easier
2. **Efficiency:** Chaalaa operations O(n) nundi O(log n) avuthayi
3. **Foundation:** BSTs, Heaps, mariyu Expression Trees anni binary trees meeda build avuthayi
4. **Memory:** Prathi node ki exactly 2 pointers (leda NULL), predictable memory usage

**Binary Tree vs General Tree**
- **General Tree:** Nodes ki enni children ayina undochu (0, 1, 2, 3, ...)
- **Binary Tree:** Nodes ki at most 2 children (0, 1, leda 2)
- Binary trees simpler kani less flexible. Chaalaa problems ki 2 choices chaalu.

**Special Cases**
- **Full Binary Tree:** Prathi node ki 0 leda 2 children (exactly 1 child unna node ledu)
- **Complete Binary Tree:** Last level thappa anni levels fully filled, last level left to right filled
- **Perfect Binary Tree:** Anni internal nodes ki 2 children, anni leaves same level lo`,
        revisionHook: "Binary Tree = prathi node ki at most 2 children. Left mariyu Right children. BSTs mariyu Heaps ki foundation.",
        belAngle: {
            questionStyle: "Binary tree yokka key constraint enti?",
            answer: "Binary tree lo prathi node ki at most 2 children (0, 1, leda 2 children) undochu. Children ni typically Left mariyu Right ani pilustharu. Ee constraint binary trees ni general trees nundi distinguish chesthundi — general trees lo nodes ki enni children ayina undochu.",
            confusion: "Binary ante 'exactly 2 children' kaadu. 'At most 2 children' antae. Node ki 0, 1, leda 2 children undochu. Inka, binary trees ni binary search trees tho confuse cheyakandi — BSTs anni binary trees, kani binary trees anni BSTs kaavu."
        }
    },
    '704': {
        title: 'Types of Binary Trees',
        definition: "Binary trees different shapes lo vasthayi: Full (prathi node ki 0 leda 2 children), Complete (last level thappa anni levels filled, left-to-right filled), Perfect (anni internal nodes ki 2 children, anni leaves same level lo), mariyu Skewed (linked list laaga degenerate avutundi). Shape performance determine chesthundi.",
        why: "Tree types understand cheyadam complexity analyze cheyadaniki crucial. Perfect tree height O(log n), fast operations enable chesthundi. Skewed tree height O(n), linear performance ki degrade avutundi. Complete trees arrays lo efficiently store cheyochu (heaps).",
        example: "Full Binary Tree: Decision tree laaga prathi question exactly 2 answers ki lead avutundi (leda stop avutundi). Complete Binary Tree: Company org chart laaga prathi level fully staffed, bottom row left-to-right filled. Perfect Binary Tree: Tournament bracket laaga prathi round lo exactly half players. Skewed Tree: Single-file line laaga andaru oka person ki report chesthaaru.",
        story: `**Shape Enduku Matters**

**Full Binary Tree**
Prathi node ki 0 leda 2 children unna binary tree. Exactly 1 child unna node ledu.
- **Property:** n nodes unte, (n+1)/2 leaves untaayi
- **Use Case:** Expression trees (operators ki 2 operands, operands leaves)
- **Example:** Mathematical expression: (a + b) * (c - d)

**Complete Binary Tree**
Anni levels completely filled except possibly last level, mariyu last level left nundi right ki filled.
- **Property:** Array lo efficiently store cheyochu (gaps undavu)
- **Use Case:** Heaps (priority queues)
- **Array Storage:** Index i lo unna node ki: Left child 2i+1 lo, Right child 2i+2 lo, Parent (i-1)/2 lo
- **Example:** Heap data structure

**Perfect Binary Tree**
Anni internal nodes ki exactly 2 children, mariyu anni leaves same level (same depth) lo untaayi.
- **Property:** Height h ayithe, nodes count = 2^(h+1) - 1
- **Property:** Leaves count = 2^h
- **Use Case:** BST ki ideal case (best performance)
- **Example:** Perfectly balanced BST

**Skewed Binary Tree**
Prathi node ki only one child unna binary tree (anni left children leda anni right children).
- **Property:** Linked list laaga degenerate avutundi
- **Performance:** O(n) height, O(n) operations (worst case)
- **Example:** Sorted order lo elements insert chesina BST

**Balanced vs Unbalanced**
- **Balanced:** Height O(log n). Operations efficient.
- **Unbalanced/Skewed:** Height O(n). Operations O(n) ki degrade avuthayi.

**Idi Enduku Matters**
Binary tree shape directly affect chesthundi:
- **Search Time:** Balanced = O(log n), Skewed = O(n)
- **Memory:** Complete trees arrays use cheyochu (space-efficient)
- **Algorithms:** Chaalaa algorithms balanced trees assume chesthayi efficiency kosam`,
        revisionHook: "Full=0 leda 2 children, Complete=array-storable, Perfect=anni leaves same level, Skewed=linked list. Shape performance ni affect chesthundi.",
        belAngle: {
            questionStyle: "Full Binary Tree mariyu Complete Binary Tree madhya difference enti?",
            answer: "Full Binary Tree lo prathi node ki 0 leda 2 children undaali (exactly 1 child unna node ledu). Complete Binary Tree lo last level thappa anni levels filled, last level left-to-right filled. Complete tree array lo efficiently store cheyochu, Full tree lo gaps undochu.",
            confusion: "Full ni Complete tho confuse cheyakandi. Full = prathi node ki 0 leda 2 children. Complete = array lo store cheyochu (left-to-right filled). Tree Full avvochu kani Complete kaadu, Complete avvochu kani Full kaadu, rendu avvochu, leda rendu kaadu. Perfect trees Full mariyu Complete rendu."
        }
    },
    '705': {
        title: 'Binary Tree Traversals',
        definition: "Tree traversal ante tree lo prathi node ni exactly once visit chese process. Arrays lo elements sequentially visit chesinatu kaadu, trees lo multiple traversal orders untaayi: Preorder (Root-Left-Right), Inorder (Left-Root-Right), mariyu Postorder (Left-Right-Root).",
        why: "Traversals tree operations ki fundamental. Tree contents print cheyadaniki, trees copy cheyadaniki, trees delete cheyadaniki, expressions evaluate cheyadaniki, data serialize cheyadaniki, elements search cheyadaniki traversals kaavaali. Different traversal orders different purposes serve chesthayi — Inorder BSTs ki sorted order isthundi, Postorder deletion ki, Preorder copying ki.",
        example: "Preorder: Book chadavadam laaga — first chapter title (Root) chaduvuthaaru, tarvata left section, tarvata right section. Inorder: Math expression chadavadam laaga — left operand chaduvuthaaru, tarvata operator (Root), tarvata right operand. Postorder: Cleaning up laaga — first left room clean chesthaaru, tarvata right room, tarvata main room (Root) last.",
        story: `**Tree lo Walking**

**Multiple Ways Enduku?**
Arrays lo index 0 nundi n-1 ki sequentially velladam laaga kaadu, trees branch avuthayi. Nodes ni different orders lo visit cheyochu, prathi order different purposes serve chesthundi.

**Moodu Standard Traversals**

**1. Preorder (Root-Left-Right)**
Visit order: Root → Left subtree → Right subtree
- Children visit chese mundu node ni process cheyandi
- Use case: Tree copy cheyadam, directory structure print cheyadam, prefix expressions
- Memory aid: "PRE" = Process Root Early

**2. Inorder (Left-Root-Right)**
Visit order: Left subtree → Root → Right subtree
- Left mariyu right children visit chese madhyalo node ni process cheyandi
- Use case: BST sorted order isthundi, infix expressions
- Memory aid: "IN" = In the middle

**3. Postorder (Left-Right-Root)**
Visit order: Left subtree → Right subtree → Root
- Rendu children visit chesina tarvata node ni process cheyandi
- Use case: Tree delete cheyadam, expressions evaluate cheyadam, postfix expressions
- Memory aid: "POST" = Process Root Last

**Ela Remember Cheyaali**
Root ni eppudu visit chesthaaro think cheyandi:
- **PRE**order: Root FIRST (children kanna mundu)
- **IN**order: Root MIDDLE lo (children madhyalo)
- **POST**order: Root LAST (children tarvata)

**Recursive Implementation**
Moodu traversals same pattern follow avuthayi:
1. Tree empty (NULL) ayithe, return
2. Recursively left subtree traverse cheyandi
3. Recursively right subtree traverse cheyandi
4. Current node ni process cheyandi

Only difference WHEN current node ni process chesthaaro:
- Preorder: Recursing mundu process
- Inorder: Left mariyu right recursion madhyalo process
- Postorder: Recursing tarvata process

**Time Complexity**
Anni traversals prathi node ni exactly once visit chesthayi: **O(n)** ikkada n nodes count.

**Space Complexity**
Tree height meeda depend avutundi: **O(h)** ikkada h height. Balanced tree ki: O(log n). Skewed tree ki: O(n).

**Special Property: Inorder + BST**
Binary Search Tree yokka Inorder traversal eppudu elements ni sorted (ascending) order lo isthundi. Endukante Left < Root < Right property smaller values ki larger values kanna mundu raavaali ani ensure chesthundi — exactly sorted order.`,
        revisionHook: "Preorder=Root first, Inorder=Root middle, Postorder=Root last. Inorder(BST)=sorted. Anni O(n) time.",
        belAngle: {
            questionStyle: "Inorder traversal lo node visitation order enti?",
            answer: "Inorder traversal nodes ni Left-Root-Right order lo visit chesthundi. Prathi node ki, first left subtree recursively visit, tarvata current node process, tarvata right subtree recursively visit. BST ki, idi elements ni sorted order lo isthundi.",
            confusion: "Traversal order ni insertion order tho confuse cheyakandi. Traversal order nodes ni ela visit chesthaaro, eppudu insert chesaaro kaadu. Inka, remember: BST yokka Inorder traversal sorted order isthundi, kani regular binary tree Inorder traversal sorted order guarantee cheyadu."
        }
    },
    '706': {
        title: 'Binary Search Tree (BST)',
        definition: "Binary Search Tree (BST) ante oka binary tree ikkada prathi node ki, left subtree lo unna values anni node value kanna less, mariyu right subtree lo unna values anni node value kanna greater. Ee ordering property efficient searching enable chesthundi.",
        why: "BSTs O(log n) average-case searching, insertion, mariyu deletion enable chesthayi — arrays leda linked lists lo O(n) linear search kanna chaalaa fast. Database indexing, symbol tables, priority queues, mariyu dynamic data meeda fast lookups kaavaalsina chota vaatadathaaru.",
        example: "Phone book ni BST laaga organize chesindi anukondi. A-M names left ki, N-Z right ki. A-M lo, A-G left ki, H-M right ki. Ee binary division continue avutundi, prathi name ni O(log n) steps lo kavvochu — anni pages scan cheyadam badhul.",
        story: `**Ordering Property**

**BST ni BST chese vishayam enti?**
Binary Search Tree oka special ordering property tho unna binary tree:
- **Left Subtree:** Values anni root kanna LESS
- **Right Subtree:** Values anni root kanna GREATER
- Ee property recursively prathi node ki hold avutundi

**Golden Rule**
Value X unna any node ki:
- Left subtree lo unna nodes anni values < X
- Right subtree lo unna nodes anni values > X
- Idi "sorted" structure create chesthundi

**Idi Enduku Work Avutundi**
Ordering property binary search enable chesthundi:
1. Target ni root tho compare cheyandi
2. Target < root ayithe, left subtree search cheyandi (right half eliminate)
3. Target > root ayithe, right subtree search cheyandi (left half eliminate)
4. Found ayye varaku leda NULL reach ayye varaku repeat cheyandi

Prathi step lo, remaining nodes lo half eliminate chesthaaru — ade O(log n)!

**BST vs Regular Binary Tree**
- **Regular Binary Tree:** Ordering constraint ledu. Kevalaam "at most 2 children"
- **BST:** Ordering constraint undi. Left < Root < Right
- BSTs anni binary trees, kani binary trees anni BSTs kaavu

**Magic Property**
**BST yokka Inorder traversal eppudu sorted (ascending) order isthundi!**

Endukante? Inorder Left → Root → Right visit chesthundi. Left < Root < Right property tho, smaller values larger values kanna mundu vasthayi — exactly sorted order.

**BST Operations**
- **Search:** O(log n) average, O(n) worst (skewed ayithe)
- **Insert:** O(log n) average, O(n) worst
- **Delete:** O(log n) average, O(n) worst
- **Inorder Traversal:** O(n) — sorted order isthundi

**BST Eppudu Degrade Avutundi**
Elements sorted order lo insert chesthe (1, 2, 3, 4, 5...), BST skewed tree (linked list) avutundi, mariyu operations O(n) avuthayi. Anduke balanced BSTs (AVL, Red-Black) exist avuthayi.`,
        revisionHook: "BST = Left < Root < Right. O(log n) search enable chesthundi. Inorder(BST) = sorted. Skewed BST = O(n) worst case.",
        belAngle: {
            questionStyle: "Binary Search Tree ni regular Binary Tree nundi distinguish chese property enti?",
            answer: "BST ki ordering property undi: prathi node ki, left subtree lo unna values anni node value kanna less, right subtree lo unna values anni greater. Regular binary tree ki asala ordering constraint ledu — just 'at most 2 children'.",
            confusion: "BST ni binary tree tho confuse cheyakandi. BSTs anni binary trees, kani binary trees anni BSTs kaavu. Key difference ordering property. Inka, remember: BST Inorder traversal sorted order isthundi, kani idi only BSTs ki work avutundi, regular binary trees ki kaadu."
        }
    },
    '707': {
        title: 'BST lo Searching',
        definition: "BST search ordering property use chesi prathi step lo remaining nodes lo half eliminate chesthundi. Root nundi start chesi, target value compare cheyandi: less ayithe left ki, greater ayithe right ki, equal ayithe found. Idi O(log n) average time complexity achieve chesthundi.",
        why: "BST search linear search kanna dramatically faster. Prathi element check cheyadam O(n) badhul, prathi step lo tree half eliminate chesthaaru O(log n). 1 million elements ki, linear search 1 million comparisons chesundi; BST search at most 20 comparisons chesundi. Anduke BSTs database indexes mariyu symbol tables power chesthayi.",
        example: "Dictionary lo word kavvadam: Page 1 nundi start cheyaru. Middle lo open chesthaaru. Mee word middle word kanna mundu vasthe, first half search chesthaaru. Tarvata vasthe, second half search chesthaaru. Word dorike varaku ee binary division repeat chesthaaru. BST search exactly ila work avutundi — divide and conquer.",
        story: `**Binary Search Algorithm**

**Ela Work Avutundi**
1. Root nundi start cheyandi
2. Target value ni current node tho compare cheyandi
3. Target == current node → Kanugonnaaru! Node return cheyandi
4. Target < current node → Left subtree search cheyandi (ikkada smaller values untaayi)
5. Target > current node → Right subtree search cheyandi (ikkada larger values untaayi)
6. NULL reach ayithe → Kanugolekapoyaaru, NULL return cheyandi

**Idi Enduku Fast**
Prathi step lo, remaining nodes lo half eliminate avutundi:
- Step 1: 50% eliminate (n/2 nodes miguluthayi)
- Step 2: Remaining lo 50% eliminate (n/4 nodes miguluthayi)
- Step 3: Remaining lo 50% eliminate (n/8 nodes miguluthayi)
- ...
- log₂(n) steps tarvata: 1 node migulutundi (found leda not found)

Idi O(log n) — logarithmic time complexity.

**Recursive Implementation**
\`\`\`
Node* search(Node* root, int target) {
    if (root == NULL || root->data == target)
        return root;
    
    if (target < root->data)
        return search(root->left, target);  // Left lo search
    else
        return search(root->right, target); // Right lo search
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
- **Average Case:** O(log n) — tree balanced ga unte
- **Best Case:** O(1) — target root lo unte
- **Worst Case:** O(n) — tree skewed (linked list laaga degenerate)

**Space Complexity**
- **Recursive:** O(h) ikkada h height (recursion stack)
- **Iterative:** O(1) — constant space

**Linear Search tho Comparison**
n = 1,000,000 elements ki:
- **Linear Search:** 1,000,000 comparisons varaku
- **BST Search:** 20 comparisons varaku (log₂(1,000,000) ≈ 20)

Adi worst case lo 50,000x faster!`,
        revisionHook: "BST search: root tho compare, smaller ayithe left, larger ayithe right. O(log n) average, O(n) worst (skewed ayithe).",
        belAngle: {
            questionStyle: "Binary Search Tree lo searching yokka time complexity enti, mariyu enduku?",
            answer: "Average case O(log n) endukante prathi step lo root tho compare chesi left leda right ki velli remaining nodes half eliminate chesthaaru. Worst case O(n) tree skewed (linked list laaga degenerate) ayithe. Logarithmic complexity prathi level lo binary division nundi vasthundi.",
            confusion: "BST search eppudu O(log n) anukondi. Tree balanced unnapude O(log n). Elements sorted order lo insert chesthe, tree skewed avutundi mariyu search O(n) ki degrade avutundi. Inka, remember BST search linear search O(n) kanna faster, kani hash table lookup O(1) kanna slower."
        }
    },
    '708': {
        title: 'Time Complexity Analysis',
        definition: "Tree operation complexity tree height meeda depend avutundi. Balanced trees height O(log n), so operations O(log n). Skewed trees height O(n), so operations O(n) ki degrade. Traversal eppudu anni nodes visit chesthundi, so shape tho sambandham lekundaa O(n).",
        why: "Complexity understand chesukovadam right data structure choose cheyadaniki mariyu performance predict cheyadaniki help chesthundi. Balanced BST O(log n) search isthundi — large datasets ki excellent. Skewed BST O(n) search isthundi — linked list kanna better kaadu. Anduke balanced BSTs (AVL, Red-Black) exist avuthayi.",
        example: "Phone book lo search cheyadam: Names randomly distributed ayithe (balanced BST), any name ~20 steps lo kavvochu (log₂ of 1 million). Names alphabetical order lo insert chesthe (skewed BST), 1 million names anni check cheyaalsina avasaram ravochu (worst case).",
        story: `**Height Enduku Matters**

**Key Insight**
Tree operations **height** meeda depend avuthayi, nodes count meeda kaadu:
- **Height = O(log n)** → Operations O(log n) ✅
- **Height = O(n)** → Operations O(n) ❌

**Balanced Tree (Best Case)**
- Height = log₂(n)
- Search: Root nundi leaf ki path follow = O(log n)
- Insert: Insertion point find cheyadam = O(log n)
- Delete: Node find + restructure = O(log n)

**Skewed Tree (Worst Case)**
- Height = n (linked list laaga degenerate)
- Search: Entire path traverse cheyaali = O(n)
- Insert: End varaku traverse cheyaali = O(n)
- Delete: Find cheyadaniki traverse cheyaali = O(n)

**Traversal Enduku Always O(n)**
Traversal prathi node ni exactly once visit chesthundi, tree shape tho sambandham lekundaa:
- Balanced tree: n nodes → O(n)
- Skewed tree: n nodes → O(n)
- Shape matter kaadu — anni nodes visit cheyaali

**Average vs Worst Case**
- **Average Case:** Random insertions assume → tree balance ga untundi → O(log n)
- **Worst Case:** Sorted order lo insert → tree skewed avutundi → O(n)

**Real-World Impact**
n = 1,000,000 ki:
- **Balanced BST:** ~20 steps lo search
- **Skewed BST:** 1,000,000 steps varaku search
- **Difference:** 50,000x slower!

Anduke self-balancing BSTs (AVL trees, Red-Black trees) automatically balance maintain chesthayi, worst-case insertions tho kuda O(log n) operations guarantee chesthayi.`,
        revisionHook: "Balanced tree: height = log n, operations = O(log n). Skewed tree: height = n, operations = O(n). Traversal eppudu O(n).",
        belAngle: {
            questionStyle: "Skewed Binary Search Tree ki O(n) search time complexity enduku untundi?",
            answer: "Skewed BST linked list laaga degenerate avutundi height = n tho. Search chesinappudu, root nundi leaf ki traverse cheyaali, n length path follow avutundi. Prathi step lo tree half eliminate cheyaleru (oka path maatrame undi), so n nodes varaku check cheyaali, O(n) worst-case complexity isthundi.",
            confusion: "BST operations anni O(log n) anukondi. Balanced unnapude O(log n). Skewed trees O(n) performance isthayi. Inka, remember traversal eppudu O(n), tree shape tho sambandham ledu, endukante anni nodes visit cheyaali. Shape only height meeda depend ayye operations ni affect chesthundi (search, insert, delete)."
        }
    },
    '709': {
        title: 'Space Complexity',
        definition: "Tree space complexity lo rendu components untaayi: n nodes ki storage space O(n), mariyu recursion stack space O(h) ikkada h tree height. Balanced trees ki, stack space O(log n); skewed trees ki, O(n).",
        why: "Space complexity understand chesukovadam stack overflow errors prevent cheyadaniki mariyu memory usage optimize cheyadaniki help chesthundi. Recursive tree algorithms deep trees lo significant stack space consume chesthayi. Iterative implementations konni operations ki space ni O(1) ki reduce cheyochu.",
        example: "Tree ni recursively traverse cheyadam: Prathi recursive call oka frame call stack ki add chesthundi. 1 million nodes unna balanced tree height ~20, so stack lo ~20 frames untaayi. 1 million nodes unna skewed tree height 1 million, so stack lo 1 million frames — stack overflow kaavochu!",
        story: `**Rendu Types of Space**

**1. Storage Space: O(n)**
Tree lo n nodes store avuthayi, prathidaani lo data mariyu pointers:
- Prathi node: data + left pointer + right pointer
- Total: n nodes × constant space per node = O(n)
- Tree shape tho sambandham ledu, idi same

**2. Recursion Stack Space: O(h)**
Recursive algorithms use chesinappudu, call stack prathi level ki oka frame store chesthundi:
- Prathi recursive call oka frame add chesthundi
- Maximum depth = tree height
- Space = O(height)

**Height Enduku Matters**
- **Balanced Tree:** Height = log n → Stack space = O(log n) ✅
- **Skewed Tree:** Height = n → Stack space = O(n) ❌

**Recursive vs Iterative**
- **Recursive Traversal:** O(h) stack space
  - Balanced: O(log n)
  - Skewed: O(n) — stack overflow kavochu!
  
- **Iterative Traversal:** O(1) leda O(h) implementation batti
  - Explicit stack use chesthe: O(h) space (recursion tho same)
  - Morris traversal use chesthe: O(1) space (stack ledu!)

**Stack Overflow Risk**
1 million nodes unna skewed tree ki:
- Height = 1,000,000
- Recursive calls = 1,000,000 stack frames
- Typical stack limit: ~1-8 MB
- Result: Stack overflow crash!

**Mitigation Strategies**
1. Explicit stack tho iterative algorithms use cheyandi
2. Morris traversal use cheyandi (O(1) space)
3. Tail recursion optimization use cheyandi (supported ayithe)
4. Trees ni balanced ga unchandi (self-balancing BSTs)

**Total Space Complexity**
- **Storage:** O(n) — eppudu
- **Recursion Stack:** O(h) — height meeda depend
- **Total:** O(n) — storage dominate chesthundi`,
        revisionHook: "Space: Storage O(n), Stack O(h). Balanced: O(log n) stack. Skewed: O(n) stack (overflow risk).",
        belAngle: {
            questionStyle: "Recursive tree traversal yokka space complexity enti, mariyu idi tree height meeda enduku depend avutundi?",
            answer: "Recursive tree traversal O(h) space complexity undi ikkada h tree height. Prathi recursive call oka frame call stack ki add chesthundi, maximum depth tree height ki equal. Balanced trees ki idi O(log n); skewed trees ki idi O(n), adi stack overflow cause cheyochu.",
            confusion: "Storage space O(n) ni recursion stack space O(h) tho confuse cheyakandi. Storage eppudu O(n) shape tho sambandham ledu. Stack space height meeda depend: balanced = O(log n), skewed = O(n). Inka, remember iterative implementations Morris traversal laanti techniques use chesi stack space ni O(1) ki reduce cheyochu."
        }
    },
    '710': {
        title: 'Tree vs Array vs Linked List',
        definition: "Prathi data structure different purposes serve chesthundi: Arrays random access O(1) lo excellent kani fixed size mariyu slow search O(n). Linked Lists dynamic size offer chesthayi kani slow access O(n). Trees hierarchical structure provide chesthayi balanced BSTs lo O(log n) search tho, hierarchical data mariyu fast lookups ki ideal.",
        why: "Right data structure choose cheyadam performance ki crucial. Arrays indexed access ki best. Linked Lists dynamic insertion/deletion ki best. Trees hierarchical relationships mariyu fast searching ki best. Trade-offs understand chesukovadam optimal design decisions teesukodaniki help chesthundi.",
        example: "File system: Arrays nested folders ni efficiently represent cheyaleru. Linked Lists parent-child relationships represent cheyaleru. Trees folders (nodes) lo subfolders (children) ni perfectly model chesthayi fast navigation tho. Database index: Arrays O(n) search kaavaali. Linked Lists O(n) search kaavaali. BST O(log n) search enable chesthundi — large databases ki essential.",
        story: `**Right Tool Choose Cheyadam**

**Array**
- **Strengths:** O(1) random access, cache-friendly (contiguous memory), simple
- **Weaknesses:** Fixed size (leda expensive resizing), O(n) search (unsorted), O(n) insertion/deletion
- **Best For:** Indexed access, size telisinappudu, sequential processing
- **Example:** Student grades ni student ID batti store cheyadam (direct index access)

**Linked List**
- **Strengths:** Dynamic size, O(1) insertion/deletion at head, flexible
- **Weaknesses:** O(n) access (traverse cheyaali), O(n) search, pointers ki extra memory
- **Best For:** Dynamic data, ends lo frequent insertions/deletions, size telidappudu
- **Example:** Queue leda stack implement cheyadam, undo/redo functionality

**Binary Search Tree**
- **Strengths:** O(log n) search/insert/delete (balanced), hierarchical structure, dynamic size
- **Weaknesses:** Skewed ayithe O(n) worst case, arrays/lists kanna complex, recursion ki O(h) space
- **Best For:** Hierarchical data, fast searching, sorted order maintain cheyadam, database indexing
- **Example:** File systems, HTML DOM, expression trees, symbol tables

**Yeppudu Ye Data Structure Use Cheyaali**

**Array use cheyandi:**
- O(1) random access index batti kaavaali
- Size fixed leda rarely change avutundi
- Elements sequentially process chesthaaru
- Memory efficiency critical

**Linked List use cheyandi:**
- Size frequently change avutundi
- Ends lo insert/delete chaalaa chesthaaru
- Random access avasaram ledu
- Memory fragmented

**Tree (BST) use cheyandi:**
- Fast searching O(log n) kaavaali
- Data lo hierarchical relationships untaayi
- Sorted order maintain cheyaali
- Dynamic size tho fast operations kaavaali

**Performance Comparison**
n = 1,000,000 elements ki:
- **Array Search:** O(n) = 1M comparisons varaku
- **Linked List Search:** O(n) = 1M comparisons varaku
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
            questionStyle: "Array leda Linked List badhul Binary Search Tree eppudu use cheyaali?",
            answer: "Fast searching O(log n) kaavaali, hierarchical data representation, sorted order maintain cheyadam, leda dynamic size tho efficient operations kaavaali ante BST use cheyandi. Arrays random access O(1) ki better, Linked Lists ends lo frequent insertions/deletions O(1) ki better. Search performance random access kanna ekkuva matter ayinappudu BSTs excel avuthayi.",
            confusion: "BSTs eppudu better anukondi. Arrays indexed access O(1) ki faster. Linked Lists simpler mariyu queue/stack implementations ki better. BSTs hierarchical structure leda fast searching kaavaali ante best. Inka, remember BST performance unbalanced ayithe O(n) ki degrade avutundi, so guaranteed O(log n) performance ki self-balancing BSTs consider cheyandi."
        }
    },
    '711': {
        title: 'Common Pitfalls & Traps',
        definition: "Trees tho work chesinappudu common mistakes: binary trees ni BSTs tho confuse cheyadam, traversal O(log n) ani assume cheyadam, skewed trees O(n) ki degrade avuthayi ani forget cheyadam, mariyu height vs depth misunderstand cheyadam. Ee pitfalls incorrect complexity analysis mariyu algorithm design ki lead avuthayi.",
        why: "Common pitfalls understand cheyadam exams mariyu interviews lo errors prevent chesthundi. Chaalaa students tree types confuse chesthaaru, complexity analysis misapply chesthaaru, leda edge cases marchipootharu. Ee traps recognize chesukovadam correct code raayataniki mariyu accurate answers ivvataniki help chesthundi.",
        example: "Trap: 'BST search eppudu O(log n)' — Wrong! Elements sorted order lo insert chesthe, BST skewed (linked list) avutundi, search O(n) avutundi. Truth: BST search balanced unnapude O(log n). Anduke self-balancing BSTs exist avuthayi.",
        story: `**Students ni Trip Chese Traps**

**Trap 1: Binary Trees Anni BSTs**
❌ **Wrong:** "Numbers unna binary tree BST"
✔ **Truth:** BST ki ordering property kaavaali: prathi node ki Left < Root < Right. Binary tree ante kevalaam "at most 2 children" — ordering avasaram ledu.

**Trap 2: Traversal O(log n)**
❌ **Wrong:** "Tree traverse cheyadaniki O(log n) time paduthundi"
✔ **Truth:** Traversal prathi node ni exactly once visit chesthundi, so idi O(n). Height O(log n) kevalaam path length meeda depend ayye operations ni affect chesthundi (search, insert, delete).

**Trap 3: BST Operations Eppudu O(log n)**
❌ **Wrong:** "BST search eppudu O(log n)"
✔ **Truth:** Balanced unnapude! Skewed BSTs (sorted order lo elements insert chesthe) O(n) ki degrade avuthayi. Anduke AVL mariyu Red-Black trees exist avuthayi.

**Trap 4: Height mariyu Depth Same**
❌ **Wrong:** "Height mariyu depth interchangeable"
✔ **Truth:** Height downward measure avutundi (node nundi deepest leaf ki). Depth upward measure avutundi (root nundi node ki). Root ki: height = tree height, depth = 0.

**Trap 5: Inorder Eppudu Sorted Order Isthundi**
❌ **Wrong:** "Inorder traversal sorted order isthundi"
✔ **Truth:** BSTs ki maatrame! Regular binary tree Inorder traversal sorted order guarantee cheyadu — BSTs ki maatrame ordering property undi.

**Trap 6: Trees lo Cycles Undochu**
❌ **Wrong:** "Tree lo previous nodes ki loop back avvochu"
✔ **Truth:** Trees definition ki acyclic. Cycle unte adi graph, tree kaadu. Trees lo any two nodes madhya exactly one path untundi.

**Trap 7: Anni Nodes Ki Two Children**
❌ **Wrong:** "Binary tree ante prathi node ki 2 children"
✔ **Truth:** Binary tree ante "at most 2 children". Nodes ki 0, 1, leda 2 children undochu. Full Binary Trees ki maatrame 0 leda 2 (1 enduku undadu).

**Trap 8: Space Complexity Eppudu O(n)**
❌ **Wrong:** "Tree operations O(n) space use chesthayi"
✔ **Truth:** Storage O(n), kani recursion stack O(h). Balanced trees ki, stack O(log n). Skewed trees ki, stack O(n) — overflow kavochu!

**Ee Traps Ni Ela Avoid Cheyaali**
1. Remember: Binary Tree ≠ BST (ordering matters!)
2. Traversal = O(n) eppudu (anni nodes visit)
3. BST performance balance meeda depend
4. Height ≠ Depth (direction matters)
5. Inorder sorted BSTs ki maatrame
6. Trees acyclic (cycles levu)
7. Binary = "at most 2", "exactly 2" kaadu
8. Recursion stack space consider cheyandi`,
        revisionHook: "Traps: Binary Tree ≠ BST, Traversal = O(n), BST ki balance kaavaali, Height ≠ Depth, Inorder sorted BST ki maatrame, Trees acyclic.",
        belAngle: {
            questionStyle: "Tree traversal time complexity gurinchi students chese common mistake enti?",
            answer: "Students traversal O(log n) anukuntharu search operations tho confuse chesi. Kani traversal prathi node ni exactly once visit chesthundi, daani valla tree shape tho sambandham lekundaa O(n) avutundi. Path length meeda depend ayye kevalaam search laanti operations ki balanced trees ki O(log n) complexity undi.",
            confusion: "Traversal O(n) ni search O(log n) tho confuse cheyakandi. Traversal anni nodes visit cheyaali, so eppudu O(n). Search prathi step lo tree half eliminate cheyochu, balanced trees ki O(log n). Inka, remember traversal complexity tree shape meeda depend avvadu — eppudu O(n) because prathi node visit cheyaali."
        }
    },
    '712': {
        title: 'Summary & Cheat Sheet',
        definition: "Trees non-linear, hierarchical data structures. Binary trees prathi node ki at most 2 children allow chesthayi. BSTs ordering add chesthayi (Left < Root < Right) O(log n) search enable chesi. Traversal O(n), operations height meeda depend. Balanced trees O(log n) isthayi, skewed trees O(n).",
        why: "Ee cheat sheet quick exam review kosam key facts consolidate chesthundi. Ee shortcuts memorize cheyyadam quickly questions answer cheyadaniki mariyu common mistakes avoid cheyadaniki help chesthundi. Exams lo repeatedly kanapadey essential facts ivi.",
        example: "Quick recall: 'Tree = hierarchical, BST = ordered, Balanced = O(log n), Skewed = O(n), Traversal = O(n), Inorder(BST) = sorted.' Ee one-liners questions answer cheyadaniki help chesthayi, motham recalculate cheyyakunda.",
        story: `**Trees Yokka Golden Rules**

**Core Concepts**
1. **Tree = Non-linear, Hierarchical** — multiple directions lo branch, parent-child relationships
2. **Binary Tree = At most 2 children** — exactly 2 kaadu, 0, 1, leda 2 undochu
3. **BST = Binary Tree + Ordering** — Left < Root < Right property
4. **Height matters** — Balanced = O(log n), Skewed = O(n)

**Key Formulas**
- **Perfect tree lo max nodes:** 2^(h+1) - 1
- **n nodes ki min height:** ⌈log₂(n+1)⌉ - 1
- **Tree lo edges:** n - 1 (root thappa prathi node ki 1 incoming edge)
- **Full binary tree lo leaves:** (n+1)/2

**Traversal Orders**
- **Preorder:** Root → Left → Right (root first process)
- **Inorder:** Left → Root → Right (root middle lo process)
- **Postorder:** Left → Right → Root (root last process)
- **Memory:** PRE = Process Root Early, IN = In middle, POST = Last

**Complexity Cheat Sheet**
- **Balanced BST:** Search/Insert/Delete = O(log n), Traversal = O(n)
- **Skewed BST:** Search/Insert/Delete = O(n), Traversal = O(n)
- **Space:** Storage = O(n), Recursion stack = O(h)

**Special Properties**
- **Inorder(BST) = Sorted** — BSTs ki maatrame, regular binary trees ki kaadu
- **Perfect tree:** Anni leaves same level, given height ki max nodes
- **Complete tree:** Array lo efficiently store cheyochu (heaps)

**Avoid Cheyaalsina Common Mistakes**
- Binary Tree ≠ BST (ordering matters!)
- Traversal ≠ O(log n) (idi O(n))
- BST ≠ Eppudu O(log n) (balanced unnapude)
- Height ≠ Depth (different directions)

**Exam Strategy**
1. First tree type identify cheyandi (binary tree vs BST)
2. Balanced undaa check cheyandi (complexity affect chesthundi)
3. Traversal eppudu O(n) ani remember cheyandi
4. Node/height calculations ki formulas use cheyandi
5. Skewed tree traps ni watch cheyandi`,
        revisionHook: "Tree: Non-linear, hierarchical. BST: Left < Root < Right. Balanced = O(log n), Skewed = O(n). Traversal = O(n). Inorder(BST) = sorted.",
        belAngle: {
            questionStyle: "Exams ki trees gurinchi remember cheyaalsina key facts enti?",
            answer: "Key facts: Trees non-linear mariyu hierarchical. Binary trees ki at most 2 children. BSTs ordering property add chesthayi (Left < Root < Right) balanced unnapude O(log n) search enable chesi. Traversal eppudu O(n). BST Inorder traversal sorted order isthundi. Balanced trees O(log n) operations, skewed trees O(n) isthayi.",
            confusion: "Understand cheyyakunda memorize cheyakandi. Ee facts enduku true o telusukondii. Inka, remember ee shortcuts balanced trees assume chesthayi — question lo skewed trees mention chesthe, complexity O(n) ki change avutundi."
        }
    }
};
