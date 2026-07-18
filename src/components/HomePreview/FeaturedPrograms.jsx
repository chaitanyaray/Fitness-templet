import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaDumbbell,
    FaHeartbeat,
    FaFire,
} from "react-icons/fa";

import StrengthImg from "../../assets/images/strength.webp";
import CardioImg from "../../assets/images/cardio.webp";
import CrossfitImg from "../../assets/images/crossfit.webp";

const programs = [
    {
        id: 1,
        title: "Strength Training",
        image: StrengthImg,
        icon: FaDumbbell,
        description:
            "Build muscle, improve strength and transform your physique with professional coaching.",
    },
    {
        id: 2,
        title: "Cardio Fitness",
        image: CardioImg,
        icon: FaHeartbeat,
        description:
            "Boost endurance, burn calories and improve heart health with modern cardio workouts.",
    },
    {
        id: 3,
        title: "CrossFit",
        image: CrossfitImg,
        icon: FaFire,
        description:
            "High-intensity functional workouts that improve speed, strength and conditioning.",
    },
];

const FeaturedPrograms = () => {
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
                        Featured Programs
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">

                        Train Smarter

                        <span className="block text-red-600">
                            Reach Your Goals Faster
                        </span>

                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">

                        Explore some of our most popular training programs,
                        carefully designed to help members achieve incredible
                        results.

                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {programs.map((program, index) => {

                        const Icon = program.icon;

                        return (

                            <motion.div
                                key={program.id}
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
                                    overflow-hidden
                                    rounded-[32px]
                                    border
                                    border-white/10
                                    bg-slate-950
                                "
                            >

                                <div className="overflow-hidden">

                                    <img
                                        src={program.image}
                                        alt={program.title}
                                        className="
                                            h-72
                                            w-full
                                            object-cover
                                            transition
                                            duration-700
                                            group-hover:scale-110
                                        "
                                    />

                                </div>

                                <div className="p-8">

                                    <div
                                        className="
                                            flex
                                            h-16
                                            w-16
                                            items-center
                                            justify-center
                                            rounded-2xl
                                            bg-red-600/10
                                            text-3xl
                                            text-red-500
                                        "
                                    >

                                        <Icon />

                                    </div>

                                    <h3 className="mt-6 text-2xl font-black text-white">
                                        {program.title}
                                    </h3>

                                    <p className="mt-5 leading-8 text-slate-400">
                                        {program.description}
                                    </p>

                                </div>

                            </motion.div>

                        );

                    })}

                </div>

                {/* CTA */}

                <div className="mt-16 text-center">

                    <Link
                        to="/programs"
                        className="
                            inline-flex
                            items-center
                            gap-3
                            rounded-full
                            bg-red-600
                            px-8
                            py-4
                            text-lg
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-700
                        "
                    >

                        View All Programs

                        <FaArrowRight />

                    </Link>

                </div>

            </div>

        </section>
    );
};

export default FeaturedPrograms;