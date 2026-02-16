export const module2Telugu: Record<string, any> = {
    't2-1': {
        title: 'Primary mariyu Foreign Keys',
        definition: 'Primary Key (PK) ante okka row ni unique ga identify chesedhi, idhi eppudu empty (NULL) ga undadhu. Foreign Key (FK) ante oka table lo unna column vere table lo unna PK ni match chestundhi.',
        why: 'Data repeat avvakunda undataniki PK, rendu tables madhya sambhandam (relationship) correct ga undataniki FK vadathamu.',
        example: 'College lo Student ID PK avthundhi, Class table lo unna Student ID FK avthundhi.',
        story: `Oka College admissions process ni chuddam.
        
        **Primary Key (PK):** Prathi student ki oka **ID Card** untundi (e.g., 101). Iddaru students ki same number undadu. Idi vallani unique ga chestundi. Evvaru ID lekunda college lo undaleru (Not Null).
        
        **Foreign Key (FK):** Meeru "CSE Class" lo join ayyaru anukondi. Class Register lo mee peru pakkana, mee **ID Card Number (101)** rastaru. Enduku? Repu mee details kavalante, aa number tho main office lo check cheyochu.
        
        Aa Class Register lo unna number eh **Foreign Key**. Adi mee ID Card (PK) ki link ayi untundi. Meeru college lo lekapothe (PK lekapothe), class register lo mee peru undakudadhu (Referential Integrity).`,
        revisionHook: 'PK = Unique + Not Null | FK = Vere table tho link'
    },
    't2-2': {
        title: 'Super Key vs Candidate Key',
        definition: 'Super Key ante row ni identify chese eh group of columns ayina. Candidate Key ante anitikante chinna Super Key (Minimal set).',
        why: 'Database fast ga pani cheyali ante manaki chinna ID kavali, anduke Candidate keys vetukuthamu.',
        example: '{ID, Name} Super Key avvochu, kani {ID} matrame Candidate Key avthundhi endukante idhi anitikante chinnadhi.',
        story: `Manam oka election lo win avvadam gurichi matladukundam.
        
        **Super Key:** Idi oka pedda group. Example ki, {Aadhar Card, Pan Card, Phone Number}. Ee moodu kalipi mimmalni identify cheyagalava? Yes. Kani idi avasarama? Anni cards enduku?
        
        **Candidate Key:** Idi "Minimal Super Key". Kevalam {Aadhar Card} chalu mimmalni identify cheyadaniki. Leda kevalam {Pan Card} chalu. Evi extra baggage leni "perfect" keys.
        
        **Primary Key:** Candidate keys lo nundi okkadanini manam "Leader" ga select chestamu. {Aadhar, Pan} rendu candidates ye, kani manam Aadhar ni Primary Key ga select chesukuntam.`,
        revisionHook: 'Candidate = Chinna/Minimal Super Key'
    }
};
