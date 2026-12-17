export const module2Telugu: Record<string, any> = {
    'py-m2-l1': {
        explanation: "Program run avutunnappudu data RAM lo untundi. Grid lo prati cell oka byte ni chupistundi. Python object ki chala bytes avasaram kavachu. Oke object ki rendu perlu undavachu.",
        keyPoints: [
            "Ee model lo prati address oka byte ni suchistundi.",
            "Memory addresses ni Python manage chestundi.",
            "Rendu perlu oke list ni suchinchavachu."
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
        explanation: "Python lo variable oka object ki pettina peru. Diagram lo label peru, box object. Oke box ki rendu labels pedithe rendu perla tho ade value chadavachu.",
        keyPoints: [
            "x = 10 ante x ane peru 10 ni suchistundi.",
            "Python mundu unna integer object ni malli vadavachu.",
            "Peru define cheyakunda vadithe NameError ravachu."
        ]
    },
    'py-m2-l3': {
        explanation:
            'Assignment ante oka name ni oka value ki connect cheyadam. Meeru x = 10 raasthe, Python first right side expression ni evaluate chestundi, tarvata x ane label create chesi, aa label ni aa value ki bind chestundi. = sign math lo "equals" kaadu — idi "ee value ni ee name ki assign cheyyi" ani meaning.',
        keyPoints: [
            'x = 10 ante: x ane name ki 10 value assign cheyyi.',
            'Python first expression evaluate chesi, tarvata name ni daniki bind chestundi.',
            '= sign assignment operator, math equality check kaadu.'
        ]
    },
    'py-m2-l4': {
        explanation: "x = 10 tarvata x = 20 raasthe x ippudu 20 ni suchistundi. Vere peru inka 10 ni suchinchavachu. Python mundu unna object ni kuda vadavachu.",
        keyPoints: [
            "Assignment tho peru suchinche object marutundi.",
            "Oke list ni rendu perlu suchisthe list lo chesina marpu renditilo kanipistundi.",
            "Object ni evaru cherukolenappudu Python dani memory ni tarvata vidudala cheyavachu."
        ]
    },
    'py-m2-l5': {
        explanation:
            'ASCII vadinappudu Python variable names letter leda underscore tho start avvali, mariyu letters, digits, mariyu underscores matrame undochu. Names case-sensitive, so "score" mariyu "Score" different variables. Python reserved keywords like class, if, leda return ni variable names ga vadakoodadu.',
        keyPoints: [
            'Letter (a–z, A–Z) leda underscore (_) tho start avvali.',
            'Letters, digits (0–9), mariyu underscores matrame undochu.',
            'Names case-sensitive: score ≠ Score ≠ SCORE.',
            'Python keywords like class, if, for, return vadakoodadu.'
        ]
    }
};
