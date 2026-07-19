import { motion } from "framer-motion";
import {
    FaStar,
    FaQuoteLeft,
} from "react-icons/fa";

const successStories = [
    {
        id: 1,
        name: "Rahul Sharma",
        goal: "Lost 18 Kg",
        duration: "6 Months",
        review:
            "The trainers completely changed my lifestyle. I never imagined I could lose this much weight naturally.",
        rating: 5,
    },
    {
        id: 2,
        name: "Priya Verma",
        goal: "Muscle Toning",
        duration: "4 Months",
        review:
            "Professional trainers, excellent equipment, and personalized workouts helped me achieve my dream physique.",
        rating: 5,
    },
    {
        id: 3,
        name: "Amit Patel",
        goal: "Strength Gain",
        duration: "8 Months",
        review:
            "Hulk Fitness Studio completely transformed my confidence. Every workout feels challenging and rewarding.",
        rating: 5,
    },
];

const ProgramsSuccess = () => {
    return (
        <section className="bg-slate-950 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Success Stories
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Real Members.
                        <span className="block text-red-600">
                            Real Transformations.
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Thousands of members have transformed their lives with
                        our training programs. Here are a few of their stories.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {successStories.map((story, index) => (

                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.15,
                            }}
                            whileHover={{
                                y: -10,
                            }}
                            className="
                                rounded-3xl
                                border
                                border-white/10
                                bg-slate-900
                                p-8
                                transition-all
                                duration-300
                                hover:border-red-500
                            "
                        >

                            <FaQuoteLeft className="mb-6 text-4xl text-red-500" />

                            <div className="mb-5 flex">

                                {[...Array(story.rating)].map((_, i) => (

                                    <FaStar
                                        key={i}
                                        className="text-yellow-400"
                                    />

                                ))}

                            </div>

                            <p className="leading-8 text-slate-300">
                                "{story.review}"
                            </p>

                            <div className="mt-8 border-t border-white/10 pt-6">

                                <h3 className="text-2xl font-bold text-white">
                                    {story.name}
                                </h3>

                                <div className="mt-3 flex justify-between text-sm">

                                    <span className="text-red-500">
                                        {story.goal}
                                    </span>

                                    <span className="text-slate-400">
                                        {story.duration}
                                    </span>

                                </div>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default ProgramsSuccess;