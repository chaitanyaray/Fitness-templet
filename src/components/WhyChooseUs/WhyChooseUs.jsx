import { motion } from "framer-motion";
import { FaAward, FaUsers } from "react-icons/fa";

import WhyCard from "./WhyCard";
import whyData from "../../data/WhyData";

import WhyImage from "../../assets/images/why-us.webp";

const WhyChooseUs = () => {
    return (
        <section
            id="why-us"
            className="relative overflow-hidden bg-slate-950 py-20"
        >
            {/* Background Glow */}

            <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[160px]" />

            <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[160px]" />

            <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-8">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-14 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Why Choose Us
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl xl:text-6xl">
                        Why Members
                        <span className="block text-red-600">
                            Trust Hulk Fitness Studio
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                        We provide everything you need to achieve your fitness goals with
                        world-class facilities, certified trainers and an inspiring
                        fitness community.
                    </p>

                </motion.div>

                {/* Main Layout */}

                <div className="grid items-start gap-10 lg:grid-cols-[58%_42%]">

                    {/* Left Side */}

                    <div className="grid gap-6 sm:grid-cols-2">

                        {whyData.map((item, index) => (
                            <WhyCard
                                key={item.id}
                                item={item}
                                index={index}
                            />
                        ))}

                    </div>

                    {/* Right Side */}

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >

                        {/* Image */}

                        <div className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.45)]">

                            <img
                                src={WhyImage}
                                alt="Why Choose Hulk Fitness Studio"
                                className="h-[760px] w-full object-cover transition duration-700 hover:scale-105"
                            />

                        </div>

                        {/* Bottom Stats */}

                        <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-4">
                            {/* Experience Card */}

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                whileHover={{ y: -5 }}
                                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-slate-900/90
                  backdrop-blur-xl
                  p-5
                "
                            >
                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white">

                                        <FaAward size={22} />

                                    </div>

                                    <div>

                                        <h3 className="text-4xl font-black text-white">
                                            10+
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            Years Experience
                                        </p>

                                    </div>

                                </div>
                            </motion.div>

                            {/* Members Card */}

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                whileHover={{ y: -5 }}
                                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-slate-900/90
                  backdrop-blur-xl
                  p-5
                "
                            >
                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white">

                                        <FaUsers size={22} />

                                    </div>

                                    <div>

                                        <h3 className="text-4xl font-black text-white">
                                            500+
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            Active Members
                                        </p>

                                    </div>

                                </div>
                            </motion.div>

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
};

export default WhyChooseUs;