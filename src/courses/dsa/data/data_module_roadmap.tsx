import React from 'react';
import { SectionType, ContentSection } from '../types';
import { SketchCard } from '../components/SketchyUI';
import { DSARoadmapSVG } from '../svg/DSARoadmapSVG';

const MODULE_NAME = "Roadmap: Learning Path";

export const moduleRoadmapData: ContentSection[] = [
    {
        id: 'roadmap-1',
        module: MODULE_NAME,
        title: 'DSA Learning Roadmap',
        shortTitle: 'Learning Roadmap',
        type: SectionType.VISUALIZATION,
        slug: 'dsa-learning-roadmap',
        definition: "A comprehensive visual roadmap showing the learning path through all Data Structures and Algorithms concepts. This roadmap illustrates the progression from fundamental concepts to advanced topics, helping you understand the relationships and dependencies between different topics.",
        why: "Understanding the learning path helps you see the big picture, plan your study journey, and understand how concepts build upon each other. This roadmap serves as a guide to navigate through the entire DSA course systematically.",
        example: "Just like a map helps you navigate a city, this roadmap helps you navigate your DSA learning journey. You can see where you are, where you've been, and where you're heading next.",
        story: `**Your Learning Journey Visualized**

This roadmap represents the complete learning path through Data Structures and Algorithms. Each node represents a concept, and the connections show how topics relate to and build upon each other.

**How to Use This Roadmap:**
- **Start at the top:** Begin with foundational concepts like Time & Space Complexity
- **Follow the paths:** The connections show logical progression and dependencies
- **Track your progress:** As you complete topics, you'll see how they connect to new concepts
- **Plan ahead:** Use it to understand what prerequisites you need before moving to advanced topics

**Key Learning Paths:**
- **Fundamentals → Arrays → Strings → Linked Lists**
- **Stacks & Queues → Trees → Advanced Structures**
- **Complexity Analysis runs throughout all topics**

The roadmap is interactive and designed to help you visualize your learning journey through the entire DSA curriculum.`,
        revisionHook: "A roadmap helps you see the forest, not just the trees.",
        animationType: 'roadmap',
        content: (
            <div className="space-y-6">
                <SketchCard className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Complete DSA Learning Roadmap</h3>
                    <p className="text-slate-700 text-sm md:text-base mb-4">
                        Explore the complete learning path through all Data Structures and Algorithms concepts.
                        This visualization shows how topics connect and build upon each other.
                    </p>
                    <DSARoadmapSVG />
                </SketchCard>
            </div>
        )
    }
];
