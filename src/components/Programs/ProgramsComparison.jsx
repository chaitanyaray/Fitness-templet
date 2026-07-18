import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaHeartbeat,
    FaFire,
} from "react-icons/fa";
import JoinButton from "../Common/JoinButton";

const programs = [
    {
        id: 1,
        title: "Strength Training",
        icon: FaDumbbell,
        level: "Intermediate",
        duration: "5 Days / Week",
        goal: "Muscle Gain",
        color: "text-red-500",
    },
    {
        id: 2,
        title: "Weight Loss",
        icon: FaHeartbeat,
        level: "Beginner",
        duration: "6 Days / Week",
        goal: "Fat Loss",
        color: "text-green-400",
    },
    {
        id: 3,
        title: "CrossFit",
        icon: FaFire,
        level: "Advanced",
        duration: "5 Days / Week",
        goal: "Strength & Endurance",
        color: "text-orange-400",
    },
];

const ProgramsComparison = () => {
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
                        Compare Programs
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Find Your
                        <span className="block text-red-600">
                            Perfect Program
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every fitness journey is different.
                        Compare our most popular programs and
                        choose the one that matches your goals.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {programs.map((program, index) => {

                        const Icon = program.icon;

                        return (

                            <motion.div
                                key={program.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.15,
                                }}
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
                                    hover:border-red-500
                                "
                            >

                                <div className={`mb-6 text-5xl ${program.color}`}>
                                    <Icon />
                                </div>

                                <h3 className="text-3xl font-black text-white">
                                    {program.title}
                                </h3>

                                <div className="mt-8 space-y-4">

                                    <div className="flex justify-between border-b border-white/10 pb-3">
                                        <span className="text-slate-400">
                                            Goal
                                        </span>

                                        <span className="font-semibold text-white">
                                            {program.goal}
                                        </span>
                                    </div>

                                    <div className="flex justify-between border-b border-white/10 pb-3">
                                        <span className="text-slate-400">
                                            Level
                                        </span>

                                        <span className="font-semibold text-white">
                                            {program.level}
                                        </span>
                                    </div>

                                    <div className="flex justify-between pb-3">
                                        <span className="text-slate-400">
                                            Schedule
                                        </span>

                                        <span className="font-semibold text-white">
                                            {program.duration}
                                        </span>
                                    </div>

                                </div>

                                <JoinButton
                                    className="
                                        mt-10
                                        flex
                                        w-full
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-red-600
                                        py-4
                                        text-white
                                        font-semibold
                                        transition-all
                                        duration-300
                                        hover:bg-red-700
                                    "
                                />

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default ProgramsComparison;