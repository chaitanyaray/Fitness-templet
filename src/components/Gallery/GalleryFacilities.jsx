import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaDumbbell,
    FaHeartbeat,
    FaFire,
    FaUsers,
    FaSpa,
    FaShower,
} from "react-icons/fa";

import FacilityImage from "../../assets/images/gallery-8.webp";

const facilities = [
    {
        icon: FaDumbbell,
        title: "Premium Strength Equipment",
    },
    {
        icon: FaHeartbeat,
        title: "Latest Cardio Machines",
    },
    {
        icon: FaFire,
        title: "Dedicated CrossFit Arena",
    },
    {
        icon: FaUsers,
        title: "Personal Training Studio",
    },
    {
        icon: FaSpa,
        title: "Recovery & Stretch Zone",
    },
    {
        icon: FaShower,
        title: "Modern Locker Rooms",
    },
];

const GalleryFacilities = () => {
    return (

        <section className="bg-slate-950 pt-8 pb-20">

            <div className="mx-auto max-w-7xl px-6">

                <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">

                    {/* ======================= */}
                    {/* LEFT SIDE */}
                    {/* ======================= */}

                    {/* Paste Part 2 Here */}
                    {/* ======================= */}
                    {/* LEFT SIDE */}
                    {/* ======================= */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >

                        {/* Image Card */}

                        <div
                            className="
            relative
            overflow-hidden
            rounded-[34px]
            border
            border-white/10
            bg-slate-900
            shadow-[0_35px_90px_rgba(0,0,0,0.45)]
        "
                        >

                            {/* Red Glow */}

                            <div
                                className="
                absolute
                bottom-16
                left-1/2
                h-72
                w-72
                -translate-x-1/2
                rounded-full
                bg-red-600/20
                blur-[120px]
            "
                            />

                            {/* Image */}

                            <img
                                src={FacilityImage}
                                alt="Hulk Fitness Studio Premium Facilities"
                                className="
                h-[620px]
                w-full
                object-cover
                transition-all
                duration-700
                hover:scale-105
            "
                            />

                            {/* Dark Overlay */}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                            {/* Floating Card */}

                            <motion.div
                                animate={{
                                    y: [0, -8, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                }}
                                className="
                absolute
                bottom-7
                right-7
                rounded-[24px]
                border
                border-white/10
                bg-slate-950/90
                px-8
                py-6
                backdrop-blur-xl
                shadow-2xl
            "
                            >

                                <h3 className="text-6xl font-black text-red-500">
                                    15+
                                </h3>

                                <p className="mt-2 text-lg text-slate-300">
                                    Training Zones
                                </p>

                            </motion.div>

                        </div>

                    </motion.div>
                    {/* ======================= */}
                    {/* RIGHT SIDE */}
                    {/* ======================= */}

                    {/* Paste Part 3 Here */}
                    {/* ======================= */}
                    {/* RIGHT SIDE */}
                    {/* ======================= */}

                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >

                        {/* Badge */}

                        <span
                            className="
            inline-flex
            rounded-full
            border
            border-red-500/30
            bg-red-500/10
            px-5
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-[4px]
            text-red-500
        "
                        >
                            Premium Facilities
                        </span>

                        {/* Heading */}

                        <h2
                            className="
            mt-6
            text-5xl
            font-black
            leading-tight
            text-white
        "
                        >
                            Everything You Need

                            <span className="block text-red-600">
                                Under One Roof
                            </span>

                        </h2>

                        {/* Description */}

                        <p
                            className="
            mt-6
            max-w-xl
            text-lg
            leading-8
            text-slate-400
        "
                        >
                            Hulk Fitness Studio combines world-class equipment, modern
                            interiors, expert coaching and a motivating atmosphere
                            to create an exceptional fitness experience for every
                            member.
                        </p>

                        {/* Facility Cards */}

                        <div className="mt-10 grid gap-4">

                            {facilities.map((item, index) => {

                                const Icon = item.icon;

                                return (

                                    <motion.div
                                        key={item.title}
                                        initial={{
                                            opacity: 0,
                                            y: 20,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: index * 0.08,
                                        }}
                                        whileHover={{
                                            scale: 1.02,
                                        }}
                                        className="
                        flex
                        items-center
                        gap-4
                        rounded-2xl
                        border
                        border-white/10
                        bg-slate-900
                        px-6
                        py-5
                        transition-all
                        duration-300
                        hover:border-red-500
                    "
                                    >

                                        {/* Icon */}

                                        <div
                                            className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-red-600/15
                            text-red-500
                        "
                                        >

                                            <Icon className="text-2xl" />

                                        </div>

                                        {/* Title */}

                                        <span
                                            className="
                            flex-1
                            text-lg
                            font-medium
                            text-white
                        "
                                        >
                                            {item.title}
                                        </span>

                                        {/* Check */}

                                        <div
                                            className="
                            flex
                            h-9
                            w-9
                            items-center
                            justify-center
                            rounded-full
                            bg-green-500
                        "
                                        >

                                            <FaCheckCircle className="text-white text-sm" />

                                        </div>

                                    </motion.div>

                                );

                            })}

                        </div>

                    </motion.div>

                </div>

            </div>

        </section>

    );
};
export default GalleryFacilities;