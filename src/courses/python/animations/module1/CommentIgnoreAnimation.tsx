import { motion } from 'framer-motion';

const CODE_LINES = [
    { text: '# this line is a comment', isComment: true },
    { text: 'message = "Hi"', isComment: false },
    { text: '# this note is ignored', isComment: true },
    { text: 'print(message)', isComment: false }
];

export const CommentIgnoreAnimation = () => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 md:p-6">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
                Comments Are Ignored
            </h4>
            <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 font-mono text-xs">
                {CODE_LINES.map((line, index) => (
                    <motion.div
                        key={line.text}
                        className={`mb-1 rounded px-2 py-1 ${line.isComment ? 'bg-rose-100 text-rose-500' : 'bg-white text-slate-700'
                            }`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: line.isComment ? [0.35, 0.7, 0.35] : 1, x: 0 }}
                        transition={{
                            delay: index * 0.12,
                            duration: 0.3,
                            repeat: line.isComment ? Infinity : 0,
                            repeatType: 'mirror'
                        }}
                    >
                        {line.text}
                    </motion.div>
                ))}
                <motion.div
                    className="mt-3 rounded bg-white px-2 py-1 text-slate-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                >
                    Output: Hi
                </motion.div>
            </div>
        </div>
    );
};
