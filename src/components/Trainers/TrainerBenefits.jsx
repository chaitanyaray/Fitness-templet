import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaUserTie,
    FaAward,
    FaHeartbeat,
    FaClock,
    FaDumbbell,
} from "react-icons/fa";

import TrainerImage from "../../assets/images/trainer-2.png";

const benefits = [
    "Certified Professional Trainers",
    "One-to-One Coaching Sessions",
    "Personalized Workout Programs",
    "Weekly Progress Tracking",
    "Nutrition & Diet Guidance",
    "Flexible Training Schedule",
];

const stats = [
    {
        id: 1,
        icon: FaUserTie,
        value: "35+",
        label: "Trainers",
    },
    {
        id: 2,
        icon: FaAward,
        value: "15+",
        label: "Certifications",
    },
    {
        id: 3,
        icon: FaHeartbeat,
        value: "5000+",
        label: "Members",
    },
    {
        id: 4,
        icon: FaClock,
        value: "24/7",
        label: "Support",
    },
];

const TrainerBenefits = () => {
    return (
        <section className="bg-slate-950 py-20">

            <div className="mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

                    {/* ========================= */}
                    {/* LEFT SIDE */}
                    {/* ========================= */}

                    {/* Paste Part 2 here */}

                    {/* ========================= */}
                    {/* LEFT SIDE */}
                    {/* ========================= */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >

                        {/* Main Card */}

                        <div
                            className="
            relative
            rounded-[34px]
            border
            border-white/10
            bg-slate-900
            overflow-hidden
            pt-8
            flex
            justify-center
            items-end
            h-[540px]
        "
                        >

                            {/* Red Glow */}

                            <div className="absolute bottom-24 h-72 w-72 rounded-full bg-red-600/25 blur-[120px]" />

                            {/* Trainer */}

                            <img
                                src={TrainerImage}
                                alt="Professional Trainer"
                                className="
                relative
                z-10
                h-[480px]
                w-auto
                object-contain
            "
                            />

                            {/* Floating Experience Card */}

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
                left-6
                bottom-24
                z-20
                rounded-2xl
                border
                border-white/10
                bg-slate-950/90
                backdrop-blur-xl
                px-6
                py-5
                shadow-2xl
            "
                            >

                                <div className="flex items-center gap-4">

                                    <div
                                        className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-full
                        bg-red-600
                    "
                                    >
                                        <FaDumbbell className="text-2xl text-white" />
                                    </div>

                                    <div>

                                        <h3 className="text-4xl font-black text-red-500">
                                            10+
                                        </h3>

                                        <p className="text-sm text-slate-400">
                                            Years Experience
                                        </p>

                                    </div>

                                </div>

                            </motion.div>

                        </div>

                        {/* Bottom Statistics */}

                        <div className="mt-5 grid grid-cols-4 gap-4">

                            {stats.map((item) => {

                                const Icon = item.icon;

                                return (

                                    <motion.div
                                        key={item.id}
                                        whileHover={{
                                            y: -5,
                                        }}
                                        className="
                        rounded-2xl
                        border
                        border-white/10
                        bg-slate-900
                        p-5
                        text-center
                        transition-all
                        duration-300
                        hover:border-red-500
                    "
                                    >

                                        <Icon className="mx-auto text-2xl text-red-500" />

                                        <h3 className="mt-3 text-3xl font-black text-white">
                                            {item.value}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {item.label}
                                        </p>

                                    </motion.div>

                                );

                            })}

                        </div>

                    </motion.div>
                    {/* ========================= */}
                    {/* RIGHT SIDE */}
                    {/* ========================= */}

                    {/* Paste Part 3 here */}
                    {/* ========================= */}
                    {/* RIGHT SIDE */}
                    {/* ========================= */}

                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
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
                            Why Train With Us
                        </span>

                        {/* Heading */}

                        <h2
                            className="
            mt-6
            text-4xl
            font-black
            leading-tight
            text-white
            md:text-5xl
            xl:text-6xl
        "
                        >
                            Coaching That

                            <span className="block text-red-600">
                                Delivers Results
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
                            Our certified trainers don't just demonstrate exercises.
                            They coach, motivate and monitor every step of your
                            fitness journey to ensure safe, effective and long-term
                            results.
                        </p>

                        {/* Benefits */}

                        <div className="mt-10 grid gap-4 sm:grid-cols-2">

                            {benefits.map((item, index) => (

                                <motion.div
                                    key={index}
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
                    gap-3
                    rounded-xl
                    border
                    border-white/10
                    bg-slate-900
                    px-5
                    py-4
                    transition-all
                    duration-300
                    hover:border-red-500
                    hover:bg-slate-800
                "
                                >

                                    <div
                                        className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        bg-red-600
                        shrink-0
                    "
                                    >
                                        <FaCheckCircle className="text-sm text-white" />
                                    </div>

                                    <span
                                        className="
                        text-sm
                        font-medium
                        text-white
                    "
                                    >
                                        {item}
                                    </span>

                                </motion.div>

                            ))}

                        </div>

                    </motion.div>
                </div>

            </div>

        </section>
    );
};
export default TrainerBenefits;