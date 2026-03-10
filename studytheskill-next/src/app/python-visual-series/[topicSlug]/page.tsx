export default function PythonTopicPage({ params }: { params: { topicSlug: string } }) {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Python Topic</h1>
            <p className="text-slate-500 font-mono text-sm">Slug: {params.topicSlug}</p>
            <p className="text-slate-400 mt-4 text-sm">Topic content will be migrated in Phase 5.</p>
        </div>
    );
}
