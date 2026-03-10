import { Topic } from '../../../types';

export const module10Telugu: Record<string, Topic> = {
    't10-1': {
        id: 't10-1',
        title: 'Triggers (Automatic Action)',
        slug: 'triggers-automatic-action',
        definition: 'Trigger anedi oka "Magic Trap". Epudaithe manam data ni Insert/Delete chestamo, idi automatic ga activate ayyi vere pani chestundi.',
        why: 'Prathi sari manual ga check cheyakunda, important panulu (like logging, backup) automatic ga jaragadaniki.',
        example: 'Delete Student -> Trigger copies student to "Deleted Bin" automatically.',
        story: `Idi oka **Motion Sensor Light** laantidi.
        
        Nuvvu switch on cheyyalsina avasaram ledu.
        Evaraina room loki enter ayithe (INSERT event), sensor gurthu patti light vestundi (Action).
        
        Alaage, Database lo evaraina "Salary Table" ni touch chesthe chalu, Trigger activate ayyi "Security Log" lo 'Evaro salary marcharu' ani rasestundi.
        Idi automatic guard laantidi.`,
        revisionHook: 'Trigger = Auto-Pilot Action',
    }
};
