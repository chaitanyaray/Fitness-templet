import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaUserTie,
    FaAppleAlt,
    FaChartLine,
    FaUsers,
    FaClock,
} from "react-icons/fa";

const benefits = [
    {
        id: 1,
        icon: FaDumbbell,
        title: "Premium Equipment",
        description:
            "Train with modern strength machines, free weights, cardio equipment, and functional fitness zones.",
    },
    {
        id: 2,
        icon: FaUserTie,
        title: "Certified Trainers",
        description:
            "Receive expert guidance from experienced fitness professionals dedicated to your success.",
    },
    {
        id: 3,
        icon: FaAppleAlt,
        title: "Nutrition Support",
        description:
            "Personalized nutrition advice and meal planning to maximize your training results.",
    },
    {
        id: 4,
        icon: FaChartLine,
        title: "Progress Tracking",
        description:
            "Monitor your improvements with regular assessments and customized fitness plans.",
    },
    {
        id: 5,
        icon: FaUsers,
        title: "Supportive Community",
        description:
            "Join a motivating community where members inspire each other to achieve their goals.",
    },
    {
        id: 6,
        icon: FaClock,
        title: "Flexible Timings",
        description:
            "Convenient operating hours so you can work out whenever it suits your schedule.",
    },
];

const PricingBenefits = () => {
    return (
        <section className="bg-slate-950 py-24">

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
                        Membership Benefits
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        More Than
                        <span className="block text-red-600">
                            Just A Membership
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every membership gives you access to professional
                        coaching, premium facilities, and a supportive
                        environment designed to help you succeed.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {benefits.map((benefit, index) => {

                        const Icon = benefit.icon;

                        return (

                            <motion.div
                                key={benefit.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.12,
                                }}
                                whileHover={{
                                    y: -10,
                                }}
                                className="
                                    group
                                    rounded-[30px]
                                    border
                                    border-white/10
                                    bg-slate-900
                                    p-8
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                "
                            >

                                {/* Icon */}

                                <div
                                    className="
                                        flex
                                        h-20
                                        w-20
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-red-600/10
                                        text-4xl
                                        text-red-500
                                        transition-all
                                        duration-300
                                        group-hover:scale-110
                                        group-hover:rotate-12
                                    "
                                >
                                    <Icon />
                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-2xl font-black text-white">
                                    {benefit.title}
                                </h3>

                                {/* Description */}

                                <p className="mt-5 leading-8 text-slate-400">
                                    {benefit.description}
                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default PricingBenefits;