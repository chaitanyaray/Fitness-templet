import { motion } from "framer-motion";
import {
    FaBullseye,
    FaEye,
    FaArrowRight,
} from "react-icons/fa";

const cards = [
    {
        id: 1,
        title: "Our Mission",
        icon: FaBullseye,
        color: "text-red-500",
        description:
            "To empower every individual through professional fitness coaching, modern equipment, personalized training programs, and a motivating environment where health, confidence, and discipline become a way of life.",
        points: [
            "Certified Professional Trainers",
            "Personalized Workout Plans",
            "Supportive Fitness Community",
            "Results Driven Approach",
        ],
    },
    {
        id: 2,
        title: "Our Vision",
        icon: FaEye,
        color: "text-green-400",
        description:
            "To become one of India's most trusted premium fitness brands by transforming lives through innovation, expert coaching, and world-class training experiences.",
        points: [
            "Premium Training Experience",
            "Latest Fitness Technology",
            "Healthy Lifestyle Education",
            "Continuous Member Growth",
        ],
    },
];

const MissionVision = () => {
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
                        Mission & Vision
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Driven By Purpose.
                        <span className="block text-red-600">
                            Inspired By Results.
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Everything we do is guided by a clear mission and a
                        long-term vision to create healthier, stronger, and more
                        confident lives.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-10 lg:grid-cols-2">

                    {cards.map((card, index) => {

                        const Icon = card.icon;

                        return (

                            <motion.div
                                key={card.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.2,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="
                                    group
                                    rounded-[32px]
                                    border
                                    border-white/10
                                    bg-slate-950
                                    p-10
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                "
                            >

                                {/* Icon */}

                                <div
                                    className={`
                                        flex
                                        h-20
                                        w-20
                                        items-center
                                        justify-center
                                        rounded-3xl
                                        bg-white/5
                                        text-4xl
                                        ${card.color}
                                    `}
                                >
                                    <Icon />
                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-3xl font-black text-white">
                                    {card.title}
                                </h3>

                                {/* Description */}

                                <p className="mt-6 leading-8 text-slate-400">
                                    {card.description}
                                </p>

                                {/* Points */}

                                <div className="mt-8 space-y-4">

                                    {card.points.map((point) => (

                                        <div
                                            key={point}
                                            className="flex items-center gap-3"
                                        >
                                            <FaArrowRight className="text-red-500" />

                                            <span className="text-slate-300">
                                                {point}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default MissionVision;