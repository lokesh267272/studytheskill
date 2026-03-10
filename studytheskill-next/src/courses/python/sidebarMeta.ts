import { Module, Topic } from '../../types';
import { PYTHON_MODULE1 } from './data/data_module1';
import { PYTHON_MODULE2 } from './data/data_module2';
import { PYTHON_MODULE3 } from './data/data_module3';
import { PYTHON_MODULE4 } from './data/data_module4';
import { PYTHON_MODULE5 } from './data/data_module5';
import { PYTHON_MODULE6 } from './data/data_module6';
import { PYTHON_MODULE7 } from './data/data_module7';
import { PYTHON_MODULE8 } from './data/data_module8';
import { PYTHON_MODULE9 } from './data/data_module9';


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
    },
    {
        id: PYTHON_MODULE2.id,
        title: PYTHON_MODULE2.title,
        priority: PYTHON_MODULE2.priority,
        topics: PYTHON_MODULE2.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE3.id,
        title: PYTHON_MODULE3.title,
        priority: PYTHON_MODULE3.priority,
        topics: PYTHON_MODULE3.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE4.id,
        title: PYTHON_MODULE4.title,
        priority: PYTHON_MODULE4.priority,
        topics: PYTHON_MODULE4.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE5.id,
        title: PYTHON_MODULE5.title,
        priority: PYTHON_MODULE5.priority,
        topics: PYTHON_MODULE5.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE6.id,
        title: PYTHON_MODULE6.title,
        priority: PYTHON_MODULE6.priority,
        topics: PYTHON_MODULE6.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE7.id,
        title: PYTHON_MODULE7.title,
        priority: PYTHON_MODULE7.priority,
        topics: PYTHON_MODULE7.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE8.id,
        title: PYTHON_MODULE8.title,
        priority: PYTHON_MODULE8.priority,
        topics: PYTHON_MODULE8.topics.map(toSidebarTopic)
    },
    {
        id: PYTHON_MODULE9.id,
        title: PYTHON_MODULE9.title,
        priority: PYTHON_MODULE9.priority,
        topics: PYTHON_MODULE9.topics.map(toSidebarTopic)
    }
];
