import { motion } from "framer-motion";
import {
    FaUsers,
    FaAward,
    FaDumbbell,
    FaHeartbeat,
} from "react-icons/fa";

import AboutGymImage from "../../assets/images/about-gym.webp";

const stats = [
    {
        id: 1,
        number: "5000+",
        label: "Happy Members",
        icon: FaUsers,
    },
    {
        id: 2,
        number: "35+",
        label: "Certified Trainers",
        icon: FaAward,
    },
    {
        id: 3,
        number: "15+",
        label: "Training Programs",
        icon: FaDumbbell,
    },
    {
        id: 4,
        number: "98%",
        label: "Success Rate",
        icon: FaHeartbeat,
    },
];

const AboutStory = () => {
    return (
        <section className="bg-slate-950 py-20">

            <div className="mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-12 lg:grid-cols-2">

                    {/* Left Image */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full"
                    >

                        <div
                            className="
                                relative
                                overflow-hidden
                                rounded-[32px]
                                border
                                border-white/10
                                shadow-2xl
                            "
                        >

                            <img
                                src={AboutGymImage}
                                alt="Hulk Fitness Studio Gym"
                                className="
                                    h-[620px]
                                    w-full
                                    object-cover
                                    transition-all
                                    duration-700
                                    hover:scale-105
                                "
                            />

                        </div>

                        {/* Floating Card */}

                        <div
                            className="
                                absolute
                                bottom-8
                                left-8
                                rounded-2xl
                                border
                                border-white/10
                                bg-slate-900/90
                                px-6
                                py-5
                                backdrop-blur-xl
                                shadow-xl
                            "
                        >

                            <p className="text-sm uppercase tracking-[3px] text-red-500">
                                Established
                            </p>

                            <h3 className="mt-2 text-4xl font-black text-white">
                                2020
                            </h3>

                        </div>

                    </motion.div>

                    {/* Right Content */}

                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full"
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
                            Our Story
                        </span>

                        <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                            Building Stronger

                            <span className="block text-red-600">
                                Lives Every Day
                            </span>

                        </h2>

                        <p className="mt-8 text-lg leading-8 text-slate-300">
                            Hulk Fitness Studio began with one mission—to create more
                            than just another gym. We wanted to build a place
                            where everyone could become stronger, healthier,
                            and more confident regardless of their fitness level.
                        </p>

                        <p className="mt-6 text-lg leading-8 text-slate-400">
                            Today, our certified coaches, world-class equipment,
                            personalized workout programs, and motivating
                            community continue helping thousands of members
                            transform their lives every day.
                        </p>

                        {/* Stats */}

                        <div className="mt-10 grid grid-cols-2 gap-5">

                            {stats.map((item) => {

                                const Icon = item.icon;

                                return (

                                    <div
                                        key={item.id}
                                        className="
                                            rounded-2xl
                                            border
                                            border-white/10
                                            bg-slate-900
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:-translate-y-1
                                            hover:border-red-500
                                        "
                                    >

                                        <Icon className="text-3xl text-red-500" />

                                        <h3 className="mt-4 text-3xl font-black text-white">
                                            {item.number}
                                        </h3>

                                        <p className="mt-2 text-slate-400">
                                            {item.label}
                                        </p>

                                    </div>

                                );

                            })}

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
};

export default AboutStory;