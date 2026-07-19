import { motion } from "framer-motion";
import {
    FaUsers,
    FaDumbbell,
    FaAward,
    FaSmileBeam,
} from "react-icons/fa";

const achievements = [
    {
        id: 1,
        icon: FaUsers,
        number: "5000+",
        title: "Active Members",
        description:
            "Thousands of members trust Hulk Fitness Studio every year to achieve their health and fitness goals.",
    },
    {
        id: 2,
        icon: FaAward,
        number: "35+",
        title: "Certified Trainers",
        description:
            "Experienced professionals dedicated to helping every member succeed safely and efficiently.",
    },
    {
        id: 3,
        icon: FaDumbbell,
        number: "15+",
        title: "Fitness Programs",
        description:
            "From beginners to athletes, we offer specialized programs for every fitness goal.",
    },
    {
        id: 4,
        icon: FaSmileBeam,
        number: "98%",
        title: "Client Satisfaction",
        description:
            "Our members consistently recommend Hulk Fitness Studio because of our results-driven approach.",
    },
];

const AboutAchievements = () => {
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
                        Our Achievements
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Numbers That
                        <span className="block text-red-600">
                            Speak For Themselves
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every milestone represents years of dedication,
                        commitment, and trust from our growing fitness
                        community.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

                    {achievements.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.15,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="
                                    group
                                    rounded-[32px]
                                    border
                                    border-white/10
                                    bg-slate-950
                                    p-8
                                    text-center
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                "
                            >

                                {/* Icon */}

                                <div
                                    className="
                                        mx-auto
                                        flex
                                        h-20
                                        w-20
                                        items-center
                                        justify-center
                                        rounded-full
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

                                {/* Number */}

                                <h3 className="mt-8 text-5xl font-black text-white">
                                    {item.number}
                                </h3>

                                {/* Title */}

                                <h4 className="mt-4 text-2xl font-bold text-white">
                                    {item.title}
                                </h4>

                                {/* Description */}

                                <p className="mt-5 leading-7 text-slate-400">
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

export default AboutAchievements;