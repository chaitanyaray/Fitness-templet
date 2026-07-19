import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

import JoinButton from "../Common/JoinButton";
import HeroStats from "./HeroStats";

const HeroContent = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full lg:w-[52%]"
        >
            <motion.div
                animate={{
                    y: [0, -5, 0],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    mb-6
                    inline-flex
                    items-center
                    gap-3
                    rounded-full
                    border
                    border-red-500/30
                    bg-red-500/10
                    px-5
                    py-2.5
                    backdrop-blur-md
                "
            >
                <span className="text-lg">🔥</span>

                <span className="text-xs font-semibold uppercase tracking-[4px] text-red-400">
                    Premium training, 24/7 access, nutrition support
                </span>
            </motion.div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[7px] text-red-500">
                NO PAIN • NO EXCUSES
            </p>

            <h1 className="text-5xl font-black leading-tight text-white md:text-6xl xl:text-[74px]">
                Train harder.

                <span className="block text-red-600">Recover smarter.</span>

                <span className="block">Become unstoppable.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-slate-300">
                HULK FITNESS STUDIO blends elite coaching, world-class equipment, and a driven community to help you build strength, endurance, and confidence faster than ever.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <JoinButton
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        bg-red-600
                        px-8
                        py-3.5
                        font-semibold
                        text-white
                        shadow-lg
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:bg-red-700
                        hover:shadow-red-600/30
                    "
                />

                <Link
                    to="/programs"
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        border
                        border-white/20
                        bg-white/5
                        px-8
                        py-3.5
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
                    Explore Programs

                    <FaArrowRight />
                </Link>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200">
                    <p className="font-semibold text-white">Custom Coaching</p>
                    <p className="mt-1 text-slate-400">Programs built for your goals.</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200">
                    <p className="font-semibold text-white">24/7 Gym Access</p>
                    <p className="mt-1 text-slate-400">Train when it fits your schedule.</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200">
                    <p className="font-semibold text-white">Nutrition Plans</p>
                    <p className="mt-1 text-slate-400">Fuel recovery and muscle growth.</p>
                </div>
            </div>

            <div className="mt-10">
                <HeroStats />
            </div>
        </motion.div>
    );
};

export default HeroContent;