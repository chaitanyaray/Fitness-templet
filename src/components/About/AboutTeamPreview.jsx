import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import Trainer1 from "../../assets/images/trainer-1.png";
import Trainer2 from "../../assets/images/trainer-2.png";
import Trainer3 from "../../assets/images/trainer-3.png";

const trainers = [
    {
        id: 1,
        image: Trainer1,
        name: "John Carter",
        role: "Strength Coach",
    },
    {
        id: 2,
        image: Trainer2,
        name: "Sophia Wilson",
        role: "Fitness Coach",
    },
    {
        id: 3,
        image: Trainer3,
        name: "David Miller",
        role: "CrossFit Expert",
    },
];

const AboutTeamPreview = () => {
    return (
        <section className="bg-slate-950 py-20">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-16 max-w-3xl text-center"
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
                        Meet Our Team
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Expert Trainers

                        <span className="block text-red-600">
                            Ready To Guide You
                        </span>

                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Our experienced trainers help members transform
                        their bodies with personalized coaching and
                        professional guidance.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {trainers.map((trainer, index) => (

                        <motion.div
                            key={trainer.id}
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
                                rounded-[30px]
                                border
                                border-white/10
                                bg-slate-900
                                transition-all
                                duration-300
                                hover:border-red-500
                            "
                        >

                            {/* Image */}

                            <div
                                className="
                                    flex
                                    h-[380px]
                                    items-end
                                    justify-center
                                    overflow-hidden
                                    bg-gradient-to-b
                                    from-slate-800
                                    to-slate-900
                                "
                            >

                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="
                                        h-[340px]
                                        w-auto
                                        object-contain
                                        transition-all
                                        duration-500
                                        group-hover:scale-105
                                    "
                                />

                            </div>

                            {/* Content */}

                            <div className="p-7 text-center">

                                <h3 className="text-2xl font-black text-white">
                                    {trainer.name}
                                </h3>

                                <p className="mt-2 text-red-500">
                                    {trainer.role}
                                </p>

                            </div>

                        </motion.div>

                    ))}

                </div>

                {/* Button */}

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-14 text-center"
                >

                    <Link
                        to="/trainers"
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
                            hover:-translate-y-1
                            hover:bg-red-700
                        "
                    >
                        Meet All Trainers

                        <FaArrowRight />
                    </Link>

                </motion.div>

            </div>

        </section>
    );
};

export default AboutTeamPreview;