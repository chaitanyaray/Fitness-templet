import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaExpand,
} from "react-icons/fa";

import Gallery1 from "../../assets/images/gallery-1.webp";
import Gallery2 from "../../assets/images/gallery-2.webp";
import Gallery3 from "../../assets/images/gallery-3.webp";
import Gallery4 from "../../assets/images/gallery-4.webp";
import Gallery5 from "../../assets/images/gallery-5.webp";
import Gallery6 from "../../assets/images/gallery-6.webp";
import Gallery7 from "../../assets/images/gallery-7.webp";
import Gallery8 from "../../assets/images/gallery-8.webp";
import Gallery9 from "../../assets/images/gallery-9.webp";

const images = [
    {
        image: Gallery1,
        title: "Strength Zone",
    },
    {
        image: Gallery2,
        title: "Cardio Area",
    },
    {
        image: Gallery3,
        title: "CrossFit Training",
    },
    {
        image: Gallery4,
        title: "Functional Fitness",
    },
    {
        image: Gallery5,
        title: "Personal Coaching",
    },
    {
        image: Gallery6,
        title: "Premium Equipment",
    },
    {
        image: Gallery7,
        title: "Workout Session",
    },
    {
        image: Gallery8,
        title: "Modern Interior",
    },
    {
        image: Gallery9,
        title: "Hulk Fitness Studio Community",
    },
];

const GalleryGrid = () => {

    const [selected, setSelected] = useState(null);

    const nextImage = () => {
        setSelected((selected + 1) % images.length);
    };

    const previousImage = () => {
        setSelected(
            (selected - 1 + images.length) % images.length
        );
    };

    return (
        <section className="bg-slate-950 pt-20 pb-8">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Gallery
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Inside
                        <span className="block text-red-600">
                            Hulk Fitness Studio
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Discover our premium facilities, inspiring workout
                        spaces and energetic fitness community.
                    </p>

                </motion.div>

                {/* Masonry Grid */}

                <div className="columns-1 gap-6 md:columns-2 xl:columns-3">

                    {images.map((item, index) => (

                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                y: 40,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.05,
                            }}
                            className="
                                group
                                relative
                                mb-6
                                cursor-pointer
                                overflow-hidden
                                rounded-3xl
                            "
                            onClick={() => setSelected(index)}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                className="
                                    w-full
                                    transition
                                    duration-700
                                    group-hover:scale-110
                                "
                            />

                            {/* Overlay */}

                            <div
                                className="
                                    absolute
                                    inset-0
                                    flex
                                    flex-col
                                    justify-end
                                    bg-gradient-to-t
                                    from-black
                                    via-black/40
                                    to-transparent
                                    p-6
                                    opacity-0
                                    transition
                                    duration-500
                                    group-hover:opacity-100
                                "
                            >

                                <FaExpand className="mb-4 text-3xl text-white" />

                                <h3 className="text-2xl font-black text-white">
                                    {item.title}
                                </h3>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

            {/* Lightbox */}

            <AnimatePresence>

                {selected !== null && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="
                            fixed
                            inset-0
                            z-[999]
                            flex
                            items-center
                            justify-center
                            bg-black/95
                            p-6
                        "
                    >

                        {/* Close */}

                        <button
                            onClick={() => setSelected(null)}
                            className="
                                absolute
                                right-8
                                top-8
                                text-4xl
                                text-white
                            "
                        >
                            <FaTimes />
                        </button>

                        {/* Previous */}

                        <button
                            onClick={previousImage}
                            className="
                                absolute
                                left-8
                                text-4xl
                                text-white
                            "
                        >
                            <FaChevronLeft />
                        </button>

                        {/* Image */}

                        <img
                            src={images[selected].image}
                            alt={images[selected].title}
                            className="
                                max-h-[85vh]
                                rounded-3xl
                            "
                        />

                        {/* Next */}

                        <button
                            onClick={nextImage}
                            className="
                                absolute
                                right-8
                                text-4xl
                                text-white
                            "
                        >
                            <FaChevronRight />
                        </button>

                    </motion.div>

                )}

            </AnimatePresence>

        </section>
    );
};

export default GalleryGrid;