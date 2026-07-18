import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

const faqs = [
    {
        question: "Can I cancel my membership anytime?",
        answer:
            "Yes. You can cancel your membership according to the terms of your selected plan. Our team will assist you with the cancellation process.",
    },
    {
        question: "Do you offer yearly membership discounts?",
        answer:
            "Yes. We offer attractive discounts on quarterly and annual memberships compared to monthly plans.",
    },
    {
        question: "Is a personal trainer included?",
        answer:
            "Personal training is included with our Standard and Premium plans. Basic members can also book personal training sessions separately.",
    },
    {
        question: "Can I freeze my membership?",
        answer:
            "Yes. Members can temporarily freeze their membership for medical reasons or extended travel, subject to our membership policy.",
    },
    {
        question: "Do you provide nutrition guidance?",
        answer:
            "Absolutely. Nutrition consultation is included in Standard and Premium memberships, with customized plans available for Premium members.",
    },
    {
        question: "Is there any joining fee or hidden charges?",
        answer:
            "No. We maintain transparent pricing with no hidden charges. Any promotional offers or registration fees will always be clearly communicated before enrollment.",
    },
];

const PricingFAQ = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-5xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >

                    <span
                        className="
                            inline-flex
                            rounded-full
                            border
                            border-red-500/30
                            bg-red-500/10
                            px-5
                            py-2
                            text-sm
                            font-semibold
                            uppercase
                            tracking-[4px]
                            text-red-500
                        "
                    >
                        FAQ
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Frequently Asked
                        <span className="block text-red-600">
                            Questions
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Here are answers to the most common questions about
                        our membership plans and gym services.
                    </p>

                </motion.div>

                {/* FAQ Items */}

                <div className="space-y-6">

                    {faqs.map((faq, index) => {

                        const isOpen = activeIndex === index;

                        return (

                            <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 20,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.08,
                                }}
                                className="
                                    overflow-hidden
                                    rounded-3xl
                                    border
                                    border-white/10
                                    bg-slate-950
                                "
                            >

                                {/* Question */}

                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="
                                        flex
                                        w-full
                                        items-center
                                        justify-between
                                        p-7
                                        text-left
                                    "
                                >

                                    <h3 className="text-lg font-bold text-white md:text-xl">
                                        {faq.question}
                                    </h3>

                                    {isOpen ? (

                                        <FaChevronUp className="text-red-500" />

                                    ) : (

                                        <FaChevronDown className="text-red-500" />

                                    )}

                                </button>

                                {/* Answer */}

                                <AnimatePresence>

                                    {isOpen && (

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

                                            <div className="border-t border-white/10 px-7 py-6">

                                                <p className="leading-8 text-slate-400">
                                                    {faq.answer}
                                                </p>

                                            </div>

                                        </motion.div>

                                    )}

                                </AnimatePresence>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default PricingFAQ;