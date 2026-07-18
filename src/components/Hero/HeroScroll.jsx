import { motion } from "framer-motion";

const HeroScroll = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
            }}
            transition={{
                delay: 1.5,
                duration: 1,
            }}
            className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center"
        >
            <motion.span
                animate={{
                    y: [0, 8, 0],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="text-xs uppercase tracking-[6px] text-slate-400"
            >
                Scroll
            </motion.span>

            <motion.div
                animate={{
                    y: [0, 12, 0],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="mt-3 flex flex-col items-center"
            >
                <div className="h-10 w-[2px] rounded-full bg-red-600" />

                <div className="mt-2 h-3 w-3 rotate-45 border-b-2 border-r-2 border-red-500" />
            </motion.div>
        </motion.div>
    );
};

export default HeroScroll;