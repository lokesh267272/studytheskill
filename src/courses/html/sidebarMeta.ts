import { Module, Topic } from '../../types';
import { HTML_MODULE1 } from './data/data_module1';

const toSidebarTopic = (topic: Topic): Topic => ({
    id: topic.id,
    title: topic.title,
    slug: topic.slug
});

export const HTML_SIDEBAR_MODULES: Module[] = [
    {
        id: HTML_MODULE1.id,
        title: HTML_MODULE1.title,
        priority: HTML_MODULE1.priority,
        topics: HTML_MODULE1.topics.map(toSidebarTopic)
    }
];
