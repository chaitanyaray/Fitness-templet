import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

const faqs = [
    {
        question: "Do I need prior gym experience?",
        answer:
            "No. Our programs are designed for beginners, intermediate members, and advanced athletes. Our trainers will guide you according to your fitness level.",
    },
    {
        question: "Which program is best for weight loss?",
        answer:
            "Our Weight Loss Program combines cardio, strength training, and nutrition guidance to help you lose fat safely and effectively.",
    },
    {
        question: "Can I change my program later?",
        answer:
            "Yes. Your trainer can modify your workout plan whenever your fitness goals or progress changes.",
    },
    {
        question: "Do you provide diet plans?",
        answer:
            "Absolutely. Depending on your membership plan, our certified nutrition experts will prepare a customized diet plan.",
    },
    {
        question: "How long does it take to see results?",
        answer:
            "Most members begin noticing improvements within 4 to 8 weeks with consistent training and proper nutrition.",
    },
    {
        question: "Is personal training available?",
        answer:
            "Yes. One-on-one personal training sessions are available for members who want faster and more personalized results.",
    },
];

const ProgramsFAQ = () => {

    const [active, setActive] = useState(0);

    return (
        <section className="bg-slate-950 py-24">

            <div className="mx-auto max-w-5xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        FAQ
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Frequently Asked
                        <span className="block text-red-600">
                            Questions
                        </span>
                    </h2>

                    <p className="mt-6 text-lg text-slate-400">
                        Have questions? Here are answers to the most common
                        questions about our fitness programs.
                    </p>

                </motion.div>

                {/* Accordion */}

                <div className="space-y-5">

                    {faqs.map((faq, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900"
                        >

                            <button
                                onClick={() =>
                                    setActive(active === index ? -1 : index)
                                }
                                className="
                                    flex
                                    w-full
                                    items-center
                                    justify-between
                                    px-8
                                    py-6
                                    text-left
                                "
                            >

                                <span className="text-xl font-bold text-white">
                                    {faq.question}
                                </span>

                                {active === index ? (
                                    <FaChevronUp className="text-red-500" />
                                ) : (
                                    <FaChevronDown className="text-red-500" />
                                )}

                            </button>

                            <AnimatePresence>

                                {active === index && (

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
                                    >

                                        <div className="border-t border-white/10 px-8 py-6">

                                            <p className="leading-8 text-slate-400">
                                                {faq.answer}
                                            </p>

                                        </div>

                                    </motion.div>

                                )}

                            </AnimatePresence>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default ProgramsFAQ;