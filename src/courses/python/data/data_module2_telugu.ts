export const module2Telugu: Record<string, any> = {
    'py-m2-l1': {
        explanation:
            'Computer lo memory (RAM) untundi, adi chinna chinna numbered cells tho tayaru ayyindi. Prathi cell lo oka piece of data store cheyochu. Variables ee cells ki friendly names istaayi, so mee program oka value okasari store chesi, raw addresses gurtu pettukokunda chala saarlu use cheyagaladu.',
        keyPoints: [
            'RAM ante numbered storage cells grid.',
            'Variables ante memory cells ki point chese labels.',
            'Value store cheyadam ante specific cell lo data rayadam.'
        ]
    },
    'py-m2-bits-bytes': {
        explanation:
            'Computer memory anni data ni binary (1s and 0s) lo numbers ga store chestundi. Data yokka smallest piece ni "bit" (0 leda 1) antaru. Eight bits kalisi oka "byte" avtundi, adi 0 nundi 255 varaku oka number represent cheyagaladu. Kindha bits tho interact chesi binary ela decimal numbers ni memory lo form chestundo chudandi.',
        keyPoints: [
            'Bit ante data yokka smallest unit (0 leda 1).',
            'Byte ante 8 bits kalisi oka group.',
            'Prathi bit position oka power of 2 ni represent chestundi (1, 2, 4, 8, ... 128).'
        ]
    },
    'py-m2-l2': {
        explanation:
            'Variable ante memory lo store chesina value ki point chese oka name. Daanni oka box meeda label antukondi — label ante variable name, box lopala data ante value. Meeru x = 10 raasthe, Python memory lo oka box create chesi, 10 lopala petti, "x" ane label antistundi, so meeru tarvata danni kanukkovachu.',
        keyPoints: [
            'Variable ante value ki point chese oka name.',
            'Idi memory location ki oka label laaga pani chestundi.',
            'x = 10 ante: box create cheyandi, 10 store cheyandi, x ani label pettandi.'
        ]
    },
    'py-m2-l3': {
        explanation:
            'Assignment ante oka name ni oka value ki connect cheyadam. Meeru x = 10 raasthe, Python first value 10 ni memory lo create chestundi, tarvata x ane label create chesi, aa label ni aa value ki bind chestundi. = sign math lo "equals" kaadu — idi "ee value ni ee name ki assign cheyyi" ani meaning.',
        keyPoints: [
            'x = 10 ante: x ane name ki 10 value assign cheyyi.',
            'Python first value create chesi, tarvata name ni daniki bind chestundi.',
            '= sign assignment operator, math equality check kaadu.'
        ]
    },
    'py-m2-l4': {
        explanation:
            'x = 10 tarvata x = 20 raasthe, Python 10 ni change cheyadu. Adi vere memory location lo brand-new object 20 create chesi, x label ni daniki move chestundi. Old 10, ippudu label ledu, garbage collection dwara automatically delete avtundi. Anduke reassignment ante "label move cheyadam," "box edit cheyadam" kaadu.',
        keyPoints: [
            'Reassignment memory lo new object create chestundi — old danini edit cheyadu.',
            'Variable label old value nundi detach ayyi new value ki point chestundi.',
            'Old, unreferenced value ni Python automatically garbage-collect chestundi.'
        ]
    },
    'py-m2-l5': {
        explanation:
            'Python variable names letter leda underscore tho start avvali, mariyu letters, digits, mariyu underscores matrame undochu. Names case-sensitive, so "score" mariyu "Score" different variables. Python reserved keywords like class, if, leda return ni variable names ga vadakoodadu.',
        keyPoints: [
            'Letter (a–z, A–Z) leda underscore (_) tho start avvali.',
            'Letters, digits (0–9), mariyu underscores matrame undochu.',
            'Names case-sensitive: score ≠ Score ≠ SCORE.',
            'Python keywords like class, if, for, return vadakoodadu.'
        ]
    }
};
