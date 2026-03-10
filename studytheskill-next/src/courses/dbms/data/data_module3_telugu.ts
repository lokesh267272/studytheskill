export const module3Telugu: Record<string, any> = {
    't3-1': {
        title: 'ER Symbols & Attributes',
        definition: 'ER (Entity-Relationship) Diagram anedi database yokka architectural blueprint. Manam Vasthuvulaku (Entities) Rectangles, Details ki (Attributes) Ovals, mariyu Actions ki (Relationships) Diamonds geestamu.',
        why: 'Illu kట్టే mundu drawing lekunda kattaru kada? Database kuda anthe. Code rayadaniki munde manam visual ga map chestamu.',
        example: '"Student" ane Rectangle ki "Name", "Age", "Marks" ane Ovals connect ayi untayi.',
        story: `Oka Architect Blueprint ni oohinchukondi.
        
        **Entities (Rectangles):** Ivi "Main Things". E.g., Student, Teacher, Course.
        
        **Attributes (Ovals):** Ivi "Details". Student ki Name, Age, Roll No untayi. Teacher ki Salary, Subject untayi.
        
        **Relationships (Diamonds):** Ivi "Actions". Student 'Learns' Course. Teacher 'Teaches' Student.
        
        Meeru database create chese mundu, paper meeda ER diagram geeste, meeku clear idea vastundi. Lekapothe illu kట్టesaka "Arey! Kitchen marchipoya!" anukunnattu untundi.`,
        revisionHook: 'Rectangle = Thing | Oval = Detail | Diamond = Action'
    },
    't3-2': {
        title: 'Advanced Attributes',
        definition: 'Konni sarlu data special ga untundi. Derived Attribute (Dashed Oval) anedi calculation dwara vastundi (Age laaga). Multi-valued Attribute (Double Oval) anedi oka list (Phone Numbers laaga).',
        why: 'Real life complex ga untundi! Janalaki multiple phone numbers untayi, andaru prathi samvatsaram peddavaallu avtaru. Ee marupualanu handle cheyadaniki manaki special symbols kavali.',
        example: 'Manam "Age" ni store cheyamu, endukante adi marutundi. "Birth Date" ni store chesi Age ni calculate chestamu (Derived). Phones kosam, manam Home, Mobile, Work (Multi-valued) pettukovachu.',
        story: `Meeru oka Government Form fill chestunnaru anukondi.
        
        **Derived Attribute (Dashed Oval):** Form lo "Age" adigite, meeru eeroju 20 rayachu. Next year adi tappu avtundi. Anduke Vallu "Date of Birth" adugutaru. System auto-calculate chestundi. Idi Derived.
        
        **Multi-valued Attribute (Double Oval):** "Phone Number" adiginappudu, meeku 2 numbers unte? Meeku 2 lines kavali. Database lo deeniki special treatment kavali (Double Oval), lekapothe first number matrame save avtundi.
        
        **Composite Attribute:** "Address" anedi okka line kaadu. H.No, Street, City, Zip... ila parts untayi. Deennine Composite Attribute antaru.`,
        revisionHook: 'Dashed = Calculated | Double = List'
    },
    't3-3': {
        title: 'Relationships & Weak Entities',
        definition: 'Weak Entity (Double Rectangle) oka dependent child laantidi—parent (Strong Entity) lekunda adi undaledu. Daanini gurthinchadaniki parent yokka key kavali.',
        why: 'Oka "Transaction" record ni oohinchukondi. "Bank Account" lekunda Transaction ki viluva ledu. Account delete chesthe, Transaction kuda delete avvali.',
        example: '"Employee" oka Strong Entity. Valla "Dependent" (insurance kosam family member) oka Weak Entity—vallu Employee valla matrame system lo unnaru.',
        story: `Oka Bank Account Transaction chuddam.
        
        **Strong Entity:** "Bank Account". Deeniki Account Number (PK) untundi. Idi independent ga undagaladu.
        
        **Weak Entity:** "Transaction" (Deposit/Withdrawal). Deeniki sontha key undadu. Transaction ID untundi kani, adi 'eh account' lo jarigindo teliyakapothe waste.
        
        Meeru Account close chesthe (Strong Entity delete), mee transaction history (Weak Entity) kuda automatic ga delete avvali. Lekapothe 'gali lo transactions' migilipotayi. Deenike **Double Diamond** relationship vadatharu.`,
        revisionHook: 'Double Rect = Weak (Needs Parent)'
    }
};
