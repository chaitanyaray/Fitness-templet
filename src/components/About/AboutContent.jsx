import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const AboutContent = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
                w-full
                py-10
                lg:py-14
                text-center
                flex
                flex-col
                items-center
                justify-center
            "
        >

            <span
                className="
                    inline-flex
                    items-center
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
                About Hulk Fitness Studio
            </span>

            <h2
                className="
                    mt-8
                    max-w-3xl
                    text-4xl
                    font-black
                    leading-tight
                    text-white
                    md:text-5xl
                    xl:text-6xl
                "
            >
                Build Your

                <span className="block mt-2 text-red-600">
                    Strongest Version
                </span>
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
                At <span className="font-bold text-white">Hulk Fitness Studio</span>,
                we believe fitness is much more than lifting weights.
                It's about becoming stronger, healthier, and more confident
                every single day.
            </p>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
                Whether you're just starting your journey or you're an
                experienced athlete, our certified coaches, premium
                equipment, and personalized workout programs help you
                achieve your goals in a motivating and professional
                environment.
            </p>

            <Link
                to="/programs"
                className="
                    group
                    mt-10
                    inline-flex
                    items-center
                    gap-3
                    rounded-full
                    bg-red-600
                    px-8
                    py-4
                    font-semibold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-red-700
                "
            >
                Explore Our Gym

                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

        </motion.div>
    );
};

export default AboutContent;