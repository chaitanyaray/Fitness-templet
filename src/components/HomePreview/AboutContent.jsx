import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import AboutFeatures from "./AboutFeatures";

const AboutContent = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
        >
            {/* Badge */}

            <div
                className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-red-500/30
                    bg-red-500/10
                    px-6
                    py-3
                    backdrop-blur-xl
                "
            >
                <span
                    className="
                        text-sm
                        font-semibold
                        uppercase
                        tracking-[4px]
                        text-red-400
                    "
                >
                    About Hulk Fitness Studio
                </span>
            </div>

            {/* Heading */}

            <h2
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
                WHERE

                <br />

                <span className="text-red-600">
                    CHAMPIONS
                </span>

                <br />

                ARE BUILT.
            </h2>

            {/* Description */}

            <p
                className="
                    mt-8
                    max-w-xl
                    text-lg
                    leading-9
                    text-slate-300
                "
            >
                Hulk Fitness Studio is more than just a gym.
                We help people transform their bodies,
                improve their health, and build confidence
                through world-class coaching, premium equipment,
                and a motivating fitness community.
            </p>

            {/* Features */}

            <AboutFeatures />

            {/* Buttons */}

            <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                <Link
                    to="/about"
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        bg-red-600
                        px-9
                        py-4
                        font-semibold
                        text-white
                        shadow-lg
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:bg-red-700
                        hover:shadow-red-600/30
                    "
                >
                    Learn More

                    <FaArrowRight />
                </Link>

                <Link
                    to="/membership"
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        border
                        border-white/15
                        bg-white/5
                        px-9
                        py-4
                        font-semibold
                        text-white
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:border-red-500
                        hover:bg-white
                        hover:text-black
                    "
                >
                    Join Today
                </Link>

            </div>

        </motion.div>
    );
};

export default AboutContent;