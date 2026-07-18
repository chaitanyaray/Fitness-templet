import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaRunning,
    FaFire,
    FaHeartbeat,
    FaAppleAlt,
    FaChild,
} from "react-icons/fa";

const specializations = [
    {
        id: 1,
        title: "Strength Training",
        description:
            "Build muscle, increase strength, and improve overall performance through progressive resistance training.",
        icon: FaDumbbell,
    },
    {
        id: 2,
        title: "Weight Loss",
        description:
            "Scientifically designed fat-loss programs combining cardio, strength, and nutrition coaching.",
        icon: FaRunning,
    },
    {
        id: 3,
        title: "CrossFit",
        description:
            "High-intensity functional workouts designed to improve endurance, power, and athletic performance.",
        icon: FaFire,
    },
    {
        id: 4,
        title: "Cardio Fitness",
        description:
            "Improve heart health, stamina, and endurance with structured cardiovascular workouts.",
        icon: FaHeartbeat,
    },
    {
        id: 5,
        title: "Nutrition Coaching",
        description:
            "Customized meal plans and nutrition guidance to maximize your fitness results.",
        icon: FaAppleAlt,
    },
    {
        id: 6,
        title: "Functional Training",
        description:
            "Improve mobility, flexibility, balance, and overall body movement for daily life.",
        icon: FaChild,
    },
];

const TrainerSpecialization = () => {
    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Expertise
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Specialized Coaching
                        <span className="block text-red-600">
                            For Every Goal
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every trainer specializes in different areas of fitness,
                        ensuring that every member receives expert guidance
                        based on their goals.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {specializations.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.12,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="
                                    group
                                    rounded-[30px]
                                    border
                                    border-white/10
                                    bg-slate-950
                                    p-8
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                "
                            >

                                <div
                                    className="
                                        flex
                                        h-18
                                        w-18
                                        items-center
                                        justify-center
                                        rounded-3xl
                                        bg-red-600/10
                                        text-4xl
                                        text-red-500
                                        transition-all
                                        duration-300
                                        group-hover:scale-110
                                    "
                                >

                                    <Icon />

                                </div>

                                <h3 className="mt-8 text-2xl font-black text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-5 leading-8 text-slate-400">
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

export default TrainerSpecialization;