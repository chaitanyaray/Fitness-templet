import { motion } from "framer-motion";
import {
    FaStar,
    FaUsers,
    FaAward,
} from "react-icons/fa";

import testimonialData from "../../data/TestimonialData";
import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
    return (
        <section
            id="testimonials"
            className="relative overflow-hidden bg-slate-900 py-20"
        >
            {/* Background Glow */}

            <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[170px]" />

            <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[170px]" />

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
                        Testimonials
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl xl:text-6xl">
                        What Our
                        <span className="block text-red-600">
                            Members Say
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Thousands of members have transformed their fitness journey with
                        Hulk Fitness Studio. Here's what some of them have to say.
                    </p>

                </motion.div>

                {/* Trust Stats */}

                <div className="mb-16 grid gap-6 sm:grid-cols-3">

                    <motion.div
                        whileHover={{ y: -6 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
                    >
                        <FaStar className="mx-auto mb-4 text-4xl text-yellow-400" />

                        <h3 className="text-4xl font-black text-white">
                            4.5
                        </h3>

                        <p className="mt-2 text-slate-400">
                            Google Rating
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -6 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
                    >
                        <FaUsers className="mx-auto mb-4 text-4xl text-red-500" />

                        <h3 className="text-4xl font-black text-white">
                            500+
                        </h3>

                        <p className="mt-2 text-slate-400">
                            Happy Members
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -6 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
                    >
                        <FaAward className="mx-auto mb-4 text-4xl text-red-500" />

                        <h3 className="text-4xl font-black text-white">
                            98%
                        </h3>

                        <p className="mt-2 text-slate-400">
                            Satisfaction Rate
                        </p>
                    </motion.div>

                </div>

                {/* Testimonial Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {testimonialData.map((testimonial, index) => (
                        <TestimonialCard
                            key={testimonial.id}
                            testimonial={testimonial}
                            index={index}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Testimonials;