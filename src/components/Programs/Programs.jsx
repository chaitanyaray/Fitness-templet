import { motion } from "framer-motion";
import ProgramCard from "./ProgramCard";
import programData from "../../data/ProgramData";

const Programs = () => {
    return (
        <section
            id="programs"
            className="relative overflow-hidden bg-slate-950 py-28 lg:py-32"
        >
            {/* Background Glow */}

            <div className="absolute left-0 top-32 h-96 w-96 rounded-full bg-red-600/10 blur-[160px]" />

            <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-red-600/10 blur-[160px]" />

            <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-8">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Our Programs
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl xl:text-6xl">
                        Train Smarter.
                        <span className="block text-red-600">
                            Become Stronger.
                        </span>
                    </h2>

                    <p className="mt-8 text-lg leading-8 text-slate-400">
                        Whether your goal is muscle building, weight loss,
                        endurance or overall wellness, our expert-designed
                        programs help you achieve real results faster.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {programData.map((program, index) => (
                        <ProgramCard
                            key={program.id}
                            program={program}
                            index={index}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Programs;