import { motion } from "framer-motion";
import {
    FaCertificate,
    FaHeartbeat,
    FaDumbbell,
    FaMedal,
    FaAppleAlt,
    FaShieldAlt,
} from "react-icons/fa";

const certifications = [
    {
        id: 1,
        title: "NASM Certified",
        description:
            "National Academy of Sports Medicine certified personal trainers.",
        icon: FaCertificate,
    },
    {
        id: 2,
        title: "ACE Certified",
        description:
            "American Council on Exercise professional fitness certification.",
        icon: FaMedal,
    },
    {
        id: 3,
        title: "CrossFit Level 1",
        description:
            "Qualified CrossFit coaches for functional fitness training.",
        icon: FaDumbbell,
    },
    {
        id: 4,
        title: "CPR & First Aid",
        description:
            "Emergency response and member safety certified trainers.",
        icon: FaShieldAlt,
    },
    {
        id: 5,
        title: "Sports Nutrition",
        description:
            "Professional guidance on healthy eating and sports nutrition.",
        icon: FaAppleAlt,
    },
    {
        id: 6,
        title: "Functional Movement",
        description:
            "Experts in mobility, flexibility, posture and injury prevention.",
        icon: FaHeartbeat,
    },
];

const TrainerCertification = () => {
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
                        Certifications
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Internationally
                        <span className="block text-red-600">
                            Certified Trainers
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Our trainers continuously upgrade their knowledge
                        through internationally recognized certifications,
                        ensuring every member receives safe and effective
                        coaching.
                    </p>

                </motion.div>

                {/* Certification Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {certifications.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.12,
                                }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.02,
                                }}
                                className="
                                    group
                                    rounded-[30px]
                                    border
                                    border-white/10
                                    bg-slate-950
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
                                        group-hover:rotate-12
                                        group-hover:scale-110
                                    "
                                >
                                    <Icon />
                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-2xl font-black text-white">
                                    {item.title}
                                </h3>

                                {/* Description */}

                                <p className="mt-5 leading-8 text-slate-400">
                                    {item.description}
                                </p>

                            </motion.div>

                        );

                    })}

                </div>

                {/* Bottom Banner */}

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="
                        mt-20
                        rounded-[32px]
                        border
                        border-red-500/20
                        bg-gradient-to-r
                        from-red-600/10
                        via-slate-900
                        to-red-600/10
                        p-10
                        text-center
                    "
                >

                    <h3 className="text-3xl font-black text-white">
                        Learn From The Best
                    </h3>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
                        Every trainer at Hulk Fitness Studio is committed to continuous
                        learning, ensuring you receive modern, science-backed
                        fitness coaching in a safe and motivating environment.
                    </p>

                </motion.div>

            </div>

        </section>
    );
};

export default TrainerCertification;