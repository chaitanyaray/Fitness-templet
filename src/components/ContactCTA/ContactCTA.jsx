import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";
import CTAFeatures from "./CTAFeatures";
import CtaBg from "../../assets/images/cta-bg.webp";
import JoinButton from "../Common/JoinButton";

const ContactCTA = () => {
    return (
        <section
            id="contact-cta"
            className="relative overflow-hidden py-24"
        >
            {/* Background Image */}

            <img
                src={CtaBg}
                alt="Hulk Fitness Studio"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Red Glow */}

            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[180px]" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="
                        mx-auto
                        max-w-5xl
                        rounded-[40px]
                        border
                        border-white/10
                        bg-white/5
                        p-8
                        backdrop-blur-xl
                        md:p-14
                        text-center
                    "
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Join Hulk Fitness Studio
                    </span>

                    <h2 className="mt-8 text-4xl font-black text-white md:text-6xl">
                        Ready To Transform
                        <span className="block text-red-600">
                            Your Fitness Journey?
                        </span>
                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
                        Become part of a community that inspires results.
                        Train with certified coaches, use world-class
                        equipment and achieve your goals faster than ever.
                    </p>

                    <div className="mx-auto mt-12 max-w-3xl">
                        <CTAFeatures />
                    </div>

                    <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">

                        <JoinButton
                            className="
                                group
                                flex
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
                                hover:bg-red-700
                                hover:scale-105
                            "
                        />

                        <button
                            className="
                                group
                                flex
                                items-center
                                gap-3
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
                                hover:bg-white
                                hover:text-black
                            "
                        >
                            <FaPlay />
                            Book Free Trial
                        </button>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default ContactCTA;