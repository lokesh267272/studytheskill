
export const module4Telugu: Record<string, any> = {
    't4-1': {
        title: '1NF (Atomicity)',
        definition: '1NF Rule: "Oka Gadilo Okkate Value Undali." Comma-lu petti list lu rayakudadu.',
        why: 'Meeru oka cell lo "Math, Science" ani raseste, computer vatini count cheyaledu, sort cheyaledu. Idi rendu pages ni athikinchadam laantidi.',
        example: 'Box lo "Pen, Pencil" ani rayakunda, rendu boxes create chesi okko daantlo okkati rayali.',
        story: `Oka classroom bench ni oohinchukondi.
        
        **Rule:** Oka chair lo okkaru matrame kurchovali.
        
        **Tappu:** Iddaru Students oke chair lo iriki kurchovadam ("Math, Science").
        
        **Solution:** Inko Chair teandi. Ippudu "Student A Chair 1 lo", "Student A Chair 2 lo" kurchunnaru. Student peru rendu sarlu ravachu, kani chair ki okkare unnaru. Ide 1NF.`,
        revisionHook: '1NF = One Value Per Box'
    },
    't4-2': {
        title: '2NF (No Half-Key Dependency)',
        definition: '2NF entante: "Sagam Key meeda aadharapadaddu." Mee Key (ID + Course) ayite, migilina details aa rendintiki sambandhinchi undali, edoka daaniki kaadu.',
        why: 'Teacher peru prathi student ki repeat cheyadam waste kada? Teacher course ki sambandinchina varu, student ki kaadu.',
        example: 'Key = (Student, Course). "Mark" okay (rendintiki sambandam). "Teacher Name" tappu (Course ki matrame sambandam).',
        story: `Oka Locker ki **Rendu Taalam Chevilu** (Keys) kavalani oohinchukondi: Student Key mariyu Course Key.
        
        **Rule:** Locker lo unna vasthuvu aa Rendu Keys vadithe ne bayataki ravali.
        
        **Tappu:** Meeru locker tericharu, lopala "Teacher Name" undi. Arey! Teacher name telusukovadaniki Student Key enduku? Course Key unte chalu kada!
        
        **Solution:** Teacher Name ni vere locker lo pettandi (Only Course Key). Ee 2-Key locker lo kevalam "Marks" lantivi pettandi (Marks ravalante Student + Course rendu kavali).`,
        revisionHook: '2NF = Whole Key Needed'
    },
    't4-3': {
        title: '3NF (No Chain Reactions)',
        definition: '3NF ante "Direct Connection Matrame". A -> B, mariyu B -> C ayite, A -> C anedi direct ga connect avvakudadu.',
        why: 'Idi data chain reaction ni aaputundi. Zip code mariste, vandala student records update cheyalsina pani undakudadu.',
        example: 'Student -> Zip Code -> City. Idi chain. Deenni cut cheyandi! Table 1: (Student, Zip). Table 2: (Zip, City).',
        story: `Primary Key (Leader) anni columns ni decide cheyali. A -> B.
        
        **Tappu:** Chain Reaction. "Student ID" -> "Zip Code" -> "City".
        Indulo Student ID direct ga City ni decide cheyatledu. Zip Code madhyalo undi.
        Prathi Student pakkana "Paris" ani rayadam waste.
        
        **Solution:** Chain ni cut cheyandi.
        Table 1: Student daggara Zip matrame undali.
        Table 2: Zip daggara City undali.
        Ippudu "Paris" ani okka sari raste chalu.`,
        revisionHook: '3NF = No A->B->C Chains'
    },
    't4-4': {
        title: 'BCNF (Strong 3NF)',
        definition: 'BCNF lo prathi nontrivial dependency X → Y ki X superkey ayi undali. Y lo X ki bayata unna attribute kanisam okati undali.',
        why: 'Employee ID okkate row ni gurthisthe adi candidate key. ID tho paatu department kalipina row ni gurthinchavachu. Ee rendu superkeys. BCNF ki minimal key avasaram ledu.',
        example: 'Oka professor oka course maatrame cheptaru. Chala mandi students ade professor daggara chadavachu. Professor → Course unna, professor tho student teliyadu.',
        story: `**Udaharana**
        Mira, Dev iddaru Rao daggara Databases chaduvutunnaru. Professor tho course telustundi kani enrollment row teliyadu. Kabatti BCNF rule tappindi.

        **Parishkaram**
        Teaching lo (Professor, Course), Assignment lo (Student, Professor) pettandi. Professor meeda join chesthe rendu enrollments malli vastayi. Oka student ki oka course lo oke professor ane niyamanni rendu tables kalipi check cheyyalsi ravachu.`,
        revisionHook: 'Prathi nontrivial dependency lo left side superkey ayi undali.'
    },
    't4-5': {
        title: '4NF (No Multi-Valued Facts)',
        definition: 'Rendu unrelated lists ni oke daggara pettaddu. Hobbies veru, Children veru. Renditini kalipite confusion.',
        why: 'Meeku 3 hobbies, 3 children unte, database 9 rows create chestundi. Adi waste.',
        example: 'Jon plays Cricket & Chess. Jon has kids Tom & Jerry. Ivi veru veru tables lo undali.',
        story: `Meeru oka profile page create chestunnaru anukondi. Hobbies (Chess, Cycling) mariyu Ista Maina Food (Pizza, Burger).
        
        **Tappu:** Renditini oke table lo pedithe...
        Row 1: Jon, Chess, Pizza
        Row 2: Jon, Cycling, Burger
        
        Jon ki Chess adinappudu Pizza matrame istama? Kaadu! Avi rendu separate vishayalu.
        Correct ga rayalante prathi combination rayali (Cartesian Product), adi chala pedda waste.
        
        **Solution:** Rendu separate tables pettandi. Hobbies ki okati, Food ki okati.`,
        revisionHook: '4NF = Separate Lists'
    },
    't4-6': {
        title: '5NF (Project-Join)',
        definition: '5NF anedi "Humpty Dumpty" rule. Table ni mukkalu chesinappudu, malli atikiste same table ravali. Tappu data rakudadu.',
        why: 'Complex 3-way relationships ni handle cheyadaniki idi vadataru.',
        example: 'Dealer -> Product -> Company. Ee moodintini separate cheyadam kastam.',
        story: `Deenine 'Humpty Dumpty' problem antaru.
        
        Okko sari manam table ni mukkalu chestam (Decomposition). Kani malli atikichinappudu (Join), leni poni data (Phantom Rows) vastundi!
        
        5NF em cheptundi ante: Meeru mukkalu chesina table ni malli perfect ga join cheyagalagali. Em data miss avvakudadu, kotha data add avvakudadu.`,
        revisionHook: '5NF = Perfect Re-Join'
    }
};
