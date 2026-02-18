import { Topic } from '../../../types';

export const module9Telugu: Record<string, Topic> = {
    't9-1': {   
        id: 't9-1',
        title: 'DDL, DML, DCL, TCL (Commands)',
        slug: 'ddl-dml-dcl-tcl-commands',
        definition: 'SQL commands 4 types. DDL illu kattadam lanti structure (Create). DML intlo samanlu pettadam lanti data (Insert). DCL keys evariki ivvalo cheppedi (Grant). TCL lock cheyadam (Commit).',
        why: 'Manam chese pani batti command marutundi. Structure marustunnama? Data marustunnama?',
        example: 'DDL: CREATE Table. DML: INSERT Data. DCL: GRANT Access. TCL: COMMIT Save.',
        story: `Idi oka **House Construction** site anuko.
        
        **DDL (The Architect):** "Ikkada wall kattali, ikkada door pettali." (CREATE, ALTER, DROP). Veellu structure ni define chestaru.
        
        **DML (The Mover):** "Ee room lo sofa pettu, aa chair teesei." (INSERT, UPDATE, DELETE). Veellu lopala unna vasthuvulatho (Data) pani chestaru.
        
        **DCL (The Security Guard):** "Nuvvu lopaliki vellochu, nuvvu velladdu." (GRANT, REVOKE). Veellu permissions chuskuntaru.
        
        **TCL (The Manager):** "Pani aipoyindi, final sign cheyyi." (COMMIT, ROLLBACK). Work ni save chestaru ledha cancel chestaru.`,
        revisionHook: 'DDL=Construction | DML=Furniture',
    }
};
