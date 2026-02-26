import { Module, Topic } from '../../types';
import { PYTHON_MODULE1 } from './data/data_module1';

const toSidebarTopic = (topic: Topic): Topic => ({
    id: topic.id,
    title: topic.title,
    slug: topic.slug
});

export const PYTHON_SIDEBAR_MODULES: Module[] = [
    {
        id: PYTHON_MODULE1.id,
        title: PYTHON_MODULE1.title,
        priority: PYTHON_MODULE1.priority,
        topics: PYTHON_MODULE1.topics.map(toSidebarTopic)
    }
];
