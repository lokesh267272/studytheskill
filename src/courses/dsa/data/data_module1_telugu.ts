export const module1Telugu: Record<string, any> = {
    '1': {
        title: 'Time Complexity ante enti?',
        definition: "Time Complexity ante mee algorithm oka pani finish cheyadaniki enni steps (operations) teesukuntundo count cheyadam, mee input size batti. Idi seconds leda minutes gurinchi KAADU — input perugutunte computer entha ekkuva pani cheyalsi vastundo count cheyadam.",
        why: "Rendu apps imagine cheyandi, rendu contact name search chestunnayi. App A prathi contact ni okati okati ga check chestundi. App B direct ga correct letter daggara ki jump chestundi. 100 contacts ki, rendu instant ga feel avtayi. Kani 10 million contacts ki, App A freeze ayipotundi, App B inka blink lo pani chestundi. Time Complexity cheptundi — EEDI app survive avtundi scale lo.",
        example: "Supermarket checkout lo groceries scan cheyadam anukondi. 5 items unte, scanner 5 saarlu beep chestundi. 100 items unte, 100 saarlu beep chestundi. Beeps number directly items number tho perugutu untundi — idi Linear Time, O(n) ani raastam.",
        story: `Modatinunchi break down cheddaam, mundu ekkadi knowledge avasaram ledu.

**"Operation" ante enti?**
Operation ante computer chese oka single pani: rendu numbers add cheyadam, values compare cheyadam, screen meeda edi print cheyadam, leda oka item lookup cheyadam. Ivi okoti okoti 1 step ga count avtundi.

**Steps count chestam enduku, time kaadu?**
Endukante time mee machine meeda depend avtundi. Gaming PC fast ga finish chestundi old laptop kante, kani rendu SAME number of steps run chestaayi. Steps universal. Seconds kaadu.

**Input size entha matter?**
"Input" ante meeru mee code ki icche data. Mee code oka list of names process chestunte, input size (daanni **n** antam) ante names count. Time complexity answer istundi: "n double ayite, naa pani kuda double avtunda? Leda explode avtunda?"

**Big Idea — Big-O Notation**
Time complexity ni Big-O notation lo raastam — O(n), O(1), leda O(n²) laaga. Idi pani yokka GROWTH RATE cheptundi:
- **O(1) — Constant:** Input entha pedda ayina pani same ga untundi. Light switch on undo ledo check cheyadam laanti — 1 room ayina 1000 rooms ayina 1 step e.
- **O(n) — Linear:** Pani input tho same rate lo perugutu untundi. 10 items = 10 steps. 1 million items = 1 million steps.
- **O(n²) — Quadratic:** Pani input yokka SQUARE laaga perugutu untundi. 10 items = 100 steps. 1000 items = 1,000,000 steps. Idi dangerously slow.

**Golden Rule**
Big-O raaseppudu constants drop chestam. Mee code 3n + 5 steps chestunte, manam O(n) ani raastam endukante massive scale lo, "3" mariyu "5" ekkuva matter avvavu. Linearly grow avtundanedi matter.`,
        revisionHook: "Time Complexity = Enni STEPS, enni SECONDS kaadu.",
        belAngle: {
            questionStyle: "Oka loop 1 nundi n varaku run avtundi. Time complexity enti?",
            answer: "O(n) — endukante loop prathi item ki okasari run avtundi, so steps count = items count.",
            confusion: "Seconds count cheyakandi. Loop body enni saarlu execute avtundo count cheyandi. n items meeda oka loop = n executions = O(n)."
        }
    },
    '2': {
        title: 'Space Complexity ante enti?',
        definition: "Space Complexity ante mee algorithm pani cheyadaniki entha extra memory (RAM) kavalo measure cheyadam, input size ki function laaga. Time Complexity steps count chesinatu, Space Complexity meeru input meeda use chese extra memory ni count chestundi.",
        why: "Memory infinite kaadu. Mee phone lo 4-8 GB RAM untundi. Mee app prathi dataset ki pedda copy create cheste, adi crash ayipotundi. Server environments lo, ekkuva memory ante ekkuva cloud bills. Space complexity teliste lean, efficient code raayagalaru.",
        example: "Table meeda cards deck sort cheyadam imagine cheyandi. Cards ante Input Space — meeru adi change cheyaleru. Sorting cheseppudu cards temporarily place chese khali spots? Adi Auxiliary Space — mee algorithm use chese EXTRA memory. Ee extra space ni minimize cheyali.",
        story: `Super simple ga cheppukundaam.

**"Space" ante emi count avtundi?**
Prathi variable, prathi array, prathi object mee code create chestundi — avi memory teesukuntayi. Space complexity adigedi: "Problem solve chestappudu entha EXTRA stuff create chesavu?"

**Rendu types of space:**
1. **Input Space:** Meeku icchina data. Meeru daanni control cheyaleru. Evaraina 1 million names list isthe, adi 1 million memory slots — enta chesina.
2. **Auxiliary Space:** MEE code processing cheseppudu use chese EXTRA memory. Idi optimize chestam!

**Total Space = Input Space + Auxiliary Space**
"Space complexity" ante usually Auxiliary Space ne antaru.

**Backpack Analogy**
Trip ki packing cheyadam laaga anukondi:
- MUST bring chese clothes (input) = fixed, change cheyalemu.
- Extra bags, toiletries, accessories meeru add chestaru (auxiliary) = MEEE choice!
- Light ga pack cheyadam (O(1) auxiliary) = same chinna pouch ni anni daniki reuse chestaru.
- Heavy ga pack cheyadam (O(n) auxiliary) = prathi outfit ki new bag testaru.

**O(1) space enduku goal:**
Mee code konni variables matrame create cheste (counter leda sum laanti), input entha pedda ayina, adi O(1) space — constant. Input 10 items ayina 10 million ayina same tiny scratch paper vadaru.

**O(n) space eappudu unavoidable:**
Konni saarlu problem efficiently solve cheyadaniki new array leda hash map create cheyaali. Idi O(n) space cost avtundi, kani O(n²) time nundi save chestundi. Deennine famous Space-Time Tradeoff antaru — fast ga cheyadaniki ekkuva memory vaddam.`,
        revisionHook: "Space Complexity = Mee code ki entha EXTRA memory kavali?",
        belAngle: {
            questionStyle: "Mee function lopala size n array create chestaru. Auxiliary space enti?",
            answer: "O(n) — endukante extra array input size tho proportional ga grow avtundi.",
            confusion: "Input Space auxiliary KAADU. Meeru create chese extra stuff matrame count avtundi. Input array ni in-place modify chesi 2 temp variables matrame use cheste, adi O(1) auxiliary space."
        }
    },
    '3': {
        title: 'Best Case, Worst Case, Average Case',
        definition: "Prathi algorithm different inputs batti different ga perform avtundi. Best Case ante fastest possible outcome (meeku luck vachindi). Worst Case ante slowest possible outcome (worst luck). Average Case ante anni possible inputs meeda typical outcome. Ivi express cheyadaniki moodu mathematical notations vadutam: Big-Omega (best), Big-Theta (average), mariyu Big-O (worst).",
        why: "Real-world systems lo, users mee app ki emi data pathipistarudo meeru control cheyaleru. Search engine ki first result match ayye query ravachu (best case) leda last lo unna result ravachu (worst case). Engineers always Worst Case ki plan chestaru endukante millions of users depend ayye system lo luck meeda depend avvakoodadu.",
        example: "Messy room lo mee keys vetakadam. Best Case: mee pocket lo unnayi (1 second). Average Case: table, sofa, kitchen — konni spots check chestaru (few minutes). Worst Case: last place lo untayi ekkada chustaro (hours).",
        story: `Simple, concrete example tho understand cheddaam.

**"Find the Card" Game**
52 cards deck shuffle chesi face down pettanu. Meeru okati okati ga flip chesi Ace of Spades kanavali.

**Best Case (Big-Omega / Ω)**
FIRST card flip chesaru — Ace of Spades! 1 flip lo done.
Idi luckiest possible outcome. Daanni **Ω(1)** — constant time ani raastam.

Simple ga: "Algorithm KI MINIMUM inta steps padutundi, enti vachina." Idi floor — deeni kante fast avvadu ee algorithm ki.

**Average Case (Big-Theta / Θ)**
Average ga, half deck — roughly 26 cards — flip chestaru kanavataniki mundu.
Idi realistic, everyday scenario. Daanni **Θ(n/2)** ani raastam, simplify cheste **Θ(n)**.

Simple ga: "Most inputs ki, algorithm roughly inta steps teesukuntundi." Idi lucky mariyu unlucky madhya middle ground.

**Worst Case (Big-O / O)**
Ace of Spades LAST card. 52 cards anni flip chestaru.
Idi unluckiest possible outcome. Daanni **O(n)** — linear time ani raastam.

Simple ga: "Algorithm EAPPUDU kuda deeni kante ekkuva steps teesukodu." Idi ceiling — guarantee.

**Worst Case enduku ekkuva care chestam?**
Production systems lo:
- Emi data vastundo predict cheyalemu.
- Users ki "average ga work avtundi" padadu. Vallu "EPPUDU work avvali" ani expect chestaru.
- Worst case chala slow unte, konni users ki app crash avtundi, adi unacceptable.

Anduke evaraina "complexity O(n)" ante, vallu daadapu always **worst case** gurinche antaru. Adi mee safety net.

**Quick Summary:**
- **Ω (Omega)** = Best Case → "Minimum inta fast"
- **Θ (Theta)** = Average Case → "Usually inta untundi"
- **O (Big-O)** = Worst Case → "Deeni kante slow avvadu"`,
        revisionHook: "Big-O = Worst Case = Mee code eappudu deeni kante slow avvadu ane guarantee.",
        belAngle: {
            questionStyle: "Linear search lo, target index 0 lo dorkite adi ee case?",
            answer: "Best Case — Ω(1). First check lo ne dorkindi, pure luck!",
            confusion: "Best case ante algorithm O(1) ani KAADU. Algorithm overall O(n) worst case lo. Best case ante THIS particular input ki lucky ayaru anthe."
        }
    },
    '4': {
        title: 'Summary & Cheat Sheet',
        definition: "Ee module motham cover chesina quick-reference guide: Time Complexity, Space Complexity, mariyu Best/Average/Worst Case analysis.",
        why: "Interviews leda exams mundu revision sheet laaga vadandi. Anni key ideas oka chota lo.",
        example: "Time = steps count cheyandi. Space = extra memory count cheyandi. Big-O = worst case guarantee.",
        story: `**Time Complexity — Key Ideas:**
- Mee code enni OPERATIONS chestundo measure chestundi, input size n batti.
- O(1) = constant (instant), O(n) = linear (input tho perugutu untundi), O(n²) = quadratic (slow!).
- Loops count cheyandi: one loop = O(n), nested loops = O(n²), no loops = probably O(1).
- Constants drop cheyandi: 3n + 5 → O(n). Fastest-growing term matrame keep cheyandi.

**Space Complexity — Key Ideas:**
- Input kante ekkuva mee code entha EXTRA memory use chestundo measure chestundi.
- Auxiliary Space = extra stuff (variables, arrays, call stack).
- O(1) space = konni variables reuse chestaru. O(n) space = size n new array create chestaru.
- Space-Time Tradeoff: fast cheyadaniki ekkuva memory vadandi (HashMap laanti).

**Best, Average, Worst Case — Key Ideas:**
- Best Case (Ω): luckiest input, minimum steps.
- Average Case (Θ): typical input, expected steps.
- Worst Case (O): unluckiest input, maximum steps — DEENI kosam engineer chestam.
- Evaraina "complexity" ante, default ga Big-O (worst case) ante.

**Interview Tip:**
Eppudu mee solution yokka Time AND Space complexity rendu cheppandi. Meeru rendu dimensions gurinchi alochistunnaru ani chupistundi.`,
        revisionHook: "Time = Steps. Space = Extra Memory. Big-O = Worst Case Guarantee.",
        belAngle: {
            questionStyle: "Complexity gurinchi eppudu gurtupettalsina oka vishayam enti?",
            answer: "Big-O SCALABILITY (growth) measure chestundi, speed kaadu. Input perugutunte performance ela marutundo cheptundi.",
            confusion: "Supercomputer meeda O(n) algorithm laptop meeda O(n) kante 'better' KAADU. Big-O same — constant factor (step ki enni seconds) matrame different."
        }
    }
};
