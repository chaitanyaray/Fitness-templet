import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const FAQItem = ({ question, answer }) => {
    const [open, setOpen] = useState(false);

    return (
        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-white/10
                bg-slate-900/70
                backdrop-blur-xl
                transition-all
                duration-300
            "
        >

            {/* Question */}

            <button
                onClick={() => setOpen(!open)}
                className="
                    flex
                    w-full
                    items-center
                    justify-between
                    px-6
                    py-5
                    text-left
                "
            >

                <h3
                    className="
                        text-lg
                        font-semibold
                        text-white
                    "
                >
                    {question}
                </h3>

                <motion.div
                    animate={{
                        rotate: open ? 180 : 0,
                    }}
                    transition={{
                        duration: 0.3,
                    }}
                >
                    <FaChevronDown className="text-red-500" />
                </motion.div>

            </button>

            {/* Answer */}

            <AnimatePresence>

                {open && (

                    <motion.div
                        initial={{
                            height: 0,
                            opacity: 0,
                        }}
                        animate={{
                            height: "auto",
                            opacity: 1,
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.3,
                        }}
                    >

                        <div className="px-6 pb-6">

                            <p className="leading-7 text-slate-400">

                                {answer}

                            </p>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
};

export default FAQItem;