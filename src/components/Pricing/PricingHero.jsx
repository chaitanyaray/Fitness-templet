import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaTags,
} from "react-icons/fa";

import PricingHeroImage from "../../assets/images/pricing-hero.webp";

const PricingHero = () => {
    return (
        <section
            className="
                relative
                flex
                min-h-screen
                items-center
                overflow-hidden
                pt-24
            "
        >
            {/* Background */}

            <img
                src={PricingHeroImage}
                alt="Hulk Fitness Studio Pricing"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Glow */}

            <div className="absolute left-0 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full bg-red-600/20 blur-[180px]" />

            {/* Content */}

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
                            items-center
                            gap-2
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
                        <FaTags />

                        Membership Plans
                    </span>

                    <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl">

                        Choose The Plan

                        <span className="block text-red-600">
                            That Fits You
                        </span>

                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">

                        Flexible membership options designed for beginners,
                        fitness enthusiasts, and professional athletes.
                        Start your journey today with a plan that matches
                        your goals.

                    </p>

                    <div className="mt-12 flex flex-col gap-5 sm:flex-row">

                        <Link
                            to="/membership"
                            className="
                                inline-flex
                                items-center
                                justify-center
                                gap-3
                                rounded-full
                                bg-red-600
                                px-8
                                py-4
                                font-semibold
                                text-white
                                transition-all
                                duration-300
                                hover:scale-105
                                hover:bg-red-700
                            "
                        >
                            Join Now

                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/contact"
                            className="
                                inline-flex
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-white/20
                                bg-white/10
                                px-8
                                py-4
                                font-semibold
                                text-white
                                backdrop-blur-xl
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

export default PricingHero;