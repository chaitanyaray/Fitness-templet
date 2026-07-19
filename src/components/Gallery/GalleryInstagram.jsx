import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaInstagram,
    FaArrowRight,
} from "react-icons/fa";

import Gallery1 from "../../assets/images/gallery-1.webp";
import Gallery2 from "../../assets/images/gallery-2.webp";
import Gallery3 from "../../assets/images/gallery-3.webp";
import Gallery4 from "../../assets/images/gallery-4.webp";
import Gallery5 from "../../assets/images/gallery-5.webp";
import Gallery6 from "../../assets/images/gallery-6.webp";

const images = [
    Gallery1,
    Gallery2,
    Gallery3,
    Gallery4,
    Gallery5,
    Gallery6,
];

const GalleryInstagram = () => {
    return (
        <section className="bg-slate-900 py-24 overflow-hidden">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-16 max-w-3xl text-center"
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
                        <FaInstagram />

                        Fitness Moments
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Every Workout
                        <span className="block text-red-600">
                            Tells A Story
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every day at Hulk Fitness Studio is filled with dedication,
                        energy, and transformation. Here's a glimpse of our
                        amazing fitness community.
                    </p>

                </motion.div>

            </div>

            {/* Desktop Grid */}

            <div className="hidden gap-5 px-6 lg:grid lg:grid-cols-6">

                {images.map((image, index) => (

                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.08,
                        }}
                        whileHover={{
                            y: -8,
                        }}
                        className="
                            group
                            overflow-hidden
                            rounded-3xl
                        "
                    >

                        <img
                            src={image}
                            alt="Fitness"
                            className="
                                h-72
                                w-full
                                object-cover
                                transition-all
                                duration-500
                                group-hover:scale-110
                            "
                        />

                    </motion.div>

                ))}

            </div>

            {/* Mobile Scroll */}

            <div
                className="
                    flex
                    gap-5
                    overflow-x-auto
                    px-6
                    lg:hidden
                    [&::-webkit-scrollbar]:hidden
                "
            >

                {images.map((image, index) => (

                    <motion.img
                        key={index}
                        initial={{
                            opacity: 0,
                            x: 40,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        viewport={{ once: true }}
                        src={image}
                        alt="Fitness"
                        className="
                            h-80
                            w-72
                            flex-shrink-0
                            rounded-3xl
                            object-cover
                        "
                    />

                ))}

            </div>

            {/* CTA */}

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-16 text-center"
            >

                <Link
                    to="/membership"
                    className="
                        inline-flex
                        items-center
                        gap-3
                        rounded-full
                        bg-red-600
                        px-8
                        py-4
                        text-lg
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:scale-105
                        hover:bg-red-700
                    "
                >

                    Become Part Of Our Community

                    <FaArrowRight />

                </Link>

            </motion.div>

        </section>
    );
};

export default GalleryInstagram;