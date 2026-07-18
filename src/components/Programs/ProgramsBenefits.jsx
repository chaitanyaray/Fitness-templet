import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaUserTie,
    FaHeartbeat,
    FaClock,
    FaAppleAlt,
    FaChartLine,
} from "react-icons/fa";

const benefits = [
    {
        id: 1,
        title: "Certified Trainers",
        description:
            "Train with experienced and certified fitness professionals.",
        icon: FaUserTie,
    },
    {
        id: 2,
        title: "Modern Equipment",
        description:
            "World-class machines and premium workout equipment.",
        icon: FaDumbbell,
    },
    {
        id: 3,
        title: "Personalized Programs",
        description:
            "Workout plans tailored to your body and fitness goals.",
        icon: FaHeartbeat,
    },
    {
        id: 4,
        title: "Flexible Timings",
        description:
            "Morning and evening batches to fit your schedule.",
        icon: FaClock,
    },
    {
        id: 5,
        title: "Nutrition Guidance",
        description:
            "Professional diet plans to maximize your results.",
        icon: FaAppleAlt,
    },
    {
        id: 6,
        title: "Progress Tracking",
        description:
            "Monitor your improvements with regular fitness assessments.",
        icon: FaChartLine,
    },
];

const ProgramsBenefits = () => {
    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Why Choose Us
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Why Our Training
                        <span className="block text-red-600">
                            Programs Stand Out
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every fitness journey is unique. That's why our
                        programs combine expert coaching, advanced equipment,
                        and personalized guidance to help you achieve
                        sustainable results.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {benefits.map((item) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="
                                    rounded-3xl
                                    border
                                    border-white/10
                                    bg-slate-950
                                    p-8
                                    transition-all
                                    duration-300
                                    hover:border-red-500/40
                                "
                            >

                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/10 text-3xl text-red-500">
                                    <Icon />
                                </div>

                                <h3 className="text-2xl font-bold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-4 leading-7 text-slate-400">
                                    {item.description}
                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default ProgramsBenefits;