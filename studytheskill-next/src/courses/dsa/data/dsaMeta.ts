import { contentData } from './data';
import { Module, Topic } from '../../../types';

// Helper to slugify text
const slugify = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

const dsaMeta: Module[] = [];

// Group contentData by module
const grouped = contentData.reduce((acc, section) => {
    if (!acc[section.module]) {
        acc[section.module] = [];
    }
    acc[section.module].push(section);
    return acc;
}, {} as Record<string, typeof contentData>);

// Sort modules if needed (assuming they are naturally ordered in contentData)
// Map to Module interface
Object.keys(grouped).forEach((moduleTitle, index) => {
    const sections = grouped[moduleTitle];
    const moduleId = `m${index + 1}`;

    const topics: Topic[] = sections.map((section, sIndex) => {
        return {
            id: section.id,
            title: section.shortTitle || section.title,
            slug: slugify(section.module + '-' + (section.shortTitle || section.title)),
            definition: '',
            why: '',
            example: '',
            belAngle: { questionStyle: '', answer: '', confusion: '' },
            revisionHook: '',
            animationType: 'none',
        } as Topic;
    });

    dsaMeta.push({
        id: moduleId,
        title: moduleTitle,
        priority: 1,
        topics: topics
    });
});

export const DSA_MODULES = dsaMeta;
