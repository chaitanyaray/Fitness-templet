import { motion } from "framer-motion";
import FAQItem from "./FAQItem";
import faqData from "../../../data/FAQData";

const MembershipFAQ = () => {
    return (
        <section className="mt-20">

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >

                {/* Badge */}

                <div className="text-center">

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

                    {/* Heading */}

                    <h2
                        className="
                            mt-6
                            text-4xl
                            font-black
                            text-white
                            md:text-5xl
                        "
                    >
                        Frequently Asked

                        <span className="block text-red-600">
                            Questions
                        </span>

                    </h2>

                    {/* Description */}

                    <p
                        className="
                            mx-auto
                            mt-6
                            max-w-2xl
                            text-lg
                            leading-8
                            text-slate-400
                        "
                    >
                        Have questions before joining?
                        Here are the answers to the most common
                        questions our members ask.
                    </p>

                </div>

                {/* FAQ List */}

                <div className="mx-auto mt-14 max-w-4xl space-y-5">

                    {faqData.map((item) => (

                        <FAQItem
                            key={item.id}
                            question={item.question}
                            answer={item.answer}
                        />

                    ))}

                </div>

            </motion.div>

        </section>
    );
};

export default MembershipFAQ;