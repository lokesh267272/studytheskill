export const module9Telugu: Record<string, any> = {
    'py-m9-l1': {
        explanation:
            'Class ante objects create cheyadaaniki oka blueprint leda template. Idi oka set of attributes (data) mariyu methods (behavior) define chestundi — aa class nundi create chesina objects ki avi untaayi. Classes tho real-world concepts ni mee code lo model cheyochu.',
        keyPoints: [
            'Class ni `class` keyword tho define chestaru, class name PascalCase lo raastaru.',
            'Class body lo method definitions mariyu optionally class-level attributes untaayi.',
            'Class daanikantha matrame em cheyadu — meeru daaninundi object (instance) create chesthe thappa.'
        ]
    },
    'py-m9-l2': {
        explanation:
            'Object ante oka class nundi create chesina specific instance. Class blueprint ayite, object aa blueprint tho build chesina real thing. Prathi object ki class define chesina data yokka own copy untundi.',
        keyPoints: [
            'Object create cheyadaaniki class name ni parentheses tho call chestaru, function call laaga: `MyClass()`.',
            'Prathi object unique instance — same class nundi create chesina multiple objects okadaniki okadu independent.',
            'Object yokka type verify cheyadaaniki `type()` leda `isinstance()` use cheyochu.'
        ]
    },
    'py-m9-l3': {
        explanation:
            '`__init__` method oka special method — meeru new object create chesina prathi saari Python automatically danni call chestundi. Idi object yokka attributes ni starting values tho initialize cheyadaaniki use chestaru. Danni mee new object kosam "setup routine" anukondhi.',
        keyPoints: [
            '`__init__` object create chesappudu automatically call avtundi — meeru directly call cheyaru.',
            '`__init__` yokka first parameter always `self`, adi new object ni refer chestundi.',
            'Object creation lo pass chesina arguments (example: `Dog("Rex")`) `self` tarvata `__init__` ki forward avtaayi.'
        ]
    },
    'py-m9-l4': {
        explanation:
            'Instance variables ante oka specific object ki belong ayye attributes. Class nundi create chesina prathi object ki instance variables yokka own independent copy untundi. Oka object data change cheste inkoka object ki em avvadu.',
        keyPoints: [
            'Instance variables ni methods lopala (usually `__init__` lo) `self.variable_name` ki assign chesi create chestaru.',
            'Prathi object own values store chestundi — avi completely independent.',
            'Instance variables access cheyadaaniki dot notation use chestaru: `object.variable_name`.'
        ]
    },
    'py-m9-l5': {
        explanation:
            'Methods ante class lopala define chesina functions. Avi aa class objects cheyagalige behaviors describe chestaayi. Methods `self` parameter through object yokka instance variables access chesi modify cheyochu.',
        keyPoints: [
            'Methods ni class body lo `def` tho define chestaru, regular functions laagane.',
            'Prathi method yokka first parameter `self` — adi calling object data ki method ki access istundi.',
            'Method call cheyadaaniki dot notation use chestaru: `object.method_name()`.'
        ]
    },
    'py-m9-l6': {
        explanation:
            '`self` parameter ante current instance ki oka reference. Method ki ee object data read cheyali leda write cheyali ani teliyajeyadaaniki self use chestaru. Python self ni automatically pass chestundi — meeru first parameter ga include cheyyali anthey.',
        keyPoints: [
            '`self` oka keyword kaadu — idi naming convention. Technically inka edi ayina pettukkovachu, kaani `self` universally use chestaru.',
            'Meeru `obj.method()` call chesappudu, Python danni `ClassName.method(obj)` ga convert chestundi behind the scenes.',
            '`self` valla prathi object daaniki own state separate ga unchukogaladu.'
        ]
    },
    'py-m9-l7': {
        explanation:
            'Ippudu meeku classes, objects, __init__, instance variables, methods, mariyu self anni ardam ayyaayi — ivi anni kalisi oka complete, realistic example lo ela work chestayo chuddam.',
        keyPoints: [
            'Class data (instance variables) mariyu behavior (methods) rendu ni oka single unit lo encapsulate chestundi.',
            'Same class nundi create chesina objects same structure share chestaayi kaani independent data hold chestaayi.',
            'Ee pattern — related data mariyu behavior group cheyadam — Object-Oriented Programming (OOP) ki foundation.'
        ]
    }
};
