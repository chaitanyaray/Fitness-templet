import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import HeroBg from "../../assets/images/programs-hero.webp";

const ProgramsHero = () => {
    return (
        <section
            className="
                relative
                flex
                min-h-[78vh]
                items-center
                overflow-hidden
                pt-24
            "
        >
            {/* Background */}

            <img
                src={HeroBg}
                alt="Programs Hero"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Left Red Gradient */}

            <div className="absolute inset-0 bg-gradient-to-r from-red-950/60 via-black/45 to-black/80" />

            {/* Content */}

            <div
                className="
                    relative
                    z-10
                    w-full
                    px-6
                    sm:px-8
                    lg:px-12
                    xl:px-16
                "
            >

                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="
                        max-w-3xl
                        text-left
                    "
                >

                    {/* Badge */}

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
                        OUR PROGRAMS
                    </span>

                    {/* Heading */}

                    <h1
                        className="
                            mt-8
                            text-5xl
                            font-black
                            leading-[0.95]
                            text-white
                            md:text-6xl
                            xl:text-7xl
                        "
                    >
                        Transform Your

                        <span className="mt-2 block text-red-600">
                            Body & Mind
                        </span>

                    </h1>

                    {/* Description */}

                    <p
                        className="
                            mt-8
                            max-w-2xl
                            text-lg
                            leading-9
                            text-slate-300
                        "
                    >
                        Discover world-class fitness programs designed for
                        beginners, athletes, and professionals. Every workout
                        is carefully created to help you become stronger,
                        healthier, more disciplined, and more confident.
                    </p>

                    {/* Buttons */}

                    <div className="mt-12 flex flex-wrap gap-5">

                        <Link
                            to="/membership"
                            className="
                                inline-flex
                                items-center
                                gap-3
                                rounded-full
                                bg-red-600
                                px-9
                                py-4
                                font-semibold
                                text-white
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:bg-red-700
                            "
                        >
                            Join Today

                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/contact"
                            className="
                                inline-flex
                                items-center
                                rounded-full
                                border
                                border-white/20
                                bg-white/5
                                px-9
                                py-4
                                font-semibold
                                text-white
                                backdrop-blur-lg
                                transition-all
                                duration-300
                                hover:border-red-500
                                hover:bg-red-600
                            "
                        >
                            Contact Us
                        </Link>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default ProgramsHero;