import { motion } from "framer-motion";
import {
    FaComments,
    FaClipboardCheck,
    FaDumbbell,
    FaChartLine,
    FaTrophy,
} from "react-icons/fa";

const steps = [
    {
        id: 1,
        title: "Free Consultation",
        description:
            "Meet our fitness experts to discuss your goals and expectations.",
        icon: FaComments,
    },
    {
        id: 2,
        title: "Fitness Assessment",
        description:
            "We analyze your body, fitness level, and lifestyle before creating your plan.",
        icon: FaClipboardCheck,
    },
    {
        id: 3,
        title: "Custom Workout Plan",
        description:
            "Receive a personalized workout and nutrition program tailored to your goals.",
        icon: FaDumbbell,
    },
    {
        id: 4,
        title: "Track Progress",
        description:
            "Regular progress reviews help you stay motivated and achieve better results.",
        icon: FaChartLine,
    },
    {
        id: 5,
        title: "Achieve Your Goals",
        description:
            "Transform your body, improve your health, and build lasting confidence.",
        icon: FaTrophy,
    },
];

const ProgramsProcess = () => {
    return (
        <section className="bg-slate-950 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Our Process
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Your Fitness Journey
                        <span className="block text-red-600">
                            Starts Here
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        We guide every member through a proven step-by-step
                        process that delivers safe, effective, and sustainable
                        fitness results.
                    </p>

                </motion.div>

                {/* Timeline */}

                <div className="relative">

                    {/* Vertical Line */}

                    <div className="absolute left-8 top-0 hidden h-full w-1 bg-red-600/20 lg:block" />

                    <div className="space-y-10">

                        {steps.map((step, index) => {

                            const Icon = step.icon;

                            return (

                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.15,
                                    }}
                                    className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900 p-8 lg:flex-row lg:items-center"
                                >

                                    {/* Step Number */}

                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white shadow-lg">

                                        <Icon />

                                    </div>

                                    {/* Content */}

                                    <div className="flex-1">

                                        <span className="text-sm font-semibold uppercase tracking-[3px] text-red-500">
                                            Step {step.id}
                                        </span>

                                        <h3 className="mt-2 text-2xl font-bold text-white">
                                            {step.title}
                                        </h3>

                                        <p className="mt-3 leading-7 text-slate-400">
                                            {step.description}
                                        </p>

                                    </div>

                                </motion.div>

                            );

                        })}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default ProgramsProcess;