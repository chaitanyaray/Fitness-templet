import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPlay } from "react-icons/fa";

import AboutHeroImage from "../../assets/images/about-gym.webp";

const AboutHero = () => {
    return (
        <section
            className="
                relative
                flex
                min-h-[75vh]
                items-center
                overflow-hidden
                pt-20
                pb-12
                lg:pt-24
                lg:pb-16
            "
        >
            {/* Background */}

            <img
                src={AboutHeroImage}
                alt="About Hulk Fitness Studio"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Glow */}

            <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-red-600/20 blur-[170px]" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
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
                            text-xs
                            font-semibold
                            uppercase
                            tracking-[4px]
                            text-red-500
                        "
                    >
                        About Hulk Fitness Studio
                    </span>

                    <h1 className="mt-6 text-5xl font-black leading-[0.95] text-white md:text-6xl xl:text-[72px]">
                        More Than

                        <span className="block text-red-600">
                            A Gym.
                        </span>

                        <span className="block">
                            A Lifestyle.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                        At Hulk Fitness Studio, we don't simply help people exercise.
                        We help them build confidence, discipline, and a healthier
                        lifestyle through expert coaching, premium facilities,
                        and a supportive community.
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                        <Link
                            to="/membership"
                            className="inline-flex items-center justify-center gap-3 rounded-full bg-red-600 px-8 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
                        >
                            Join Now
                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-red-500 hover:bg-red-600"
                        >
                            <FaPlay />
                            Contact Us
                        </Link>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default AboutHero;