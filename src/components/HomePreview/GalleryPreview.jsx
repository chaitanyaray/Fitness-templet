import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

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

const GalleryPreview = () => {
    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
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
                            text-sm
                            font-semibold
                            uppercase
                            tracking-[4px]
                            text-red-500
                        "
                    >
                        Gallery Preview
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">

                        Explore Our

                        <span className="block text-red-600">
                            Premium Gym
                        </span>

                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Take a quick look inside Hulk Fitness Studio and experience our
                        premium facilities, modern equipment, and energetic
                        training environment.
                    </p>

                </motion.div>

                {/* Gallery Grid */}

                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">

                    {images.map((image, index) => (

                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                scale: 0.9,
                            }}
                            whileInView={{
                                opacity: 1,
                                scale: 1,
                            }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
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
                                alt={`Gallery ${index + 1}`}
                                className="
                                    h-56
                                    w-full
                                    object-cover
                                    transition-all
                                    duration-700
                                    group-hover:scale-110
                                "
                            />

                        </motion.div>

                    ))}

                </div>

                {/* CTA */}

                <div className="mt-16 text-center">

                    <Link
                        to="/gallery"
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

                        View Full Gallery

                        <FaArrowRight />

                    </Link>

                </div>

            </div>

        </section>
    );
};

export default GalleryPreview;