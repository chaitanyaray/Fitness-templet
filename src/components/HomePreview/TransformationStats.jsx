import { motion } from "framer-motion";
import {
    FaUsers,
    FaAward,
    FaUserTie,
    FaStar,
} from "react-icons/fa";

const stats = [
    {
        id: 1,
        icon: FaUsers,
        number: 10000,
        suffix: "+",
        title: "Happy Members",
    },
    {
        id: 2,
        icon: FaAward,
        number: 15,
        suffix: "+",
        title: "Years Experience",
    },
    {
        id: 3,
        icon: FaUserTie,
        number: 35,
        suffix: "+",
        title: "Certified Trainers",
    },
    {
        id: 4,
        icon: FaStar,
        number: 4.5,
        suffix: "/5",
        title: "Member Rating",
    },
];

const TransformationStats = () => {
    return (
        <section className="bg-slate-950 py-18">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-14 max-w-3xl text-center"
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
                            text-xs
                            font-semibold
                            uppercase
                            tracking-[4px]
                            text-red-500
                        "
                    >
                        Our Achievements
                    </span>

                    <h2 className="mt-5 text-4xl font-black text-white md:text-5xl">

                        Numbers That

                        <span className="block text-red-600">
                            Inspire Confidence
                        </span>

                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-400">
                        Thousands of members have trusted Hulk Fitness Studio
                        to transform their lives through expert coaching,
                        premium facilities and a supportive community.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((stat, index) => {

                        const Icon = stat.icon;

                        return (

                            <motion.div
                                key={stat.id}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.12,
                                }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                }}
                                className="
                                    rounded-[28px]
                                    border
                                    border-white/10
                                    bg-slate-900
                                    p-8
                                    text-center
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                    hover:shadow-[0_20px_45px_rgba(239,68,68,0.15)]
                                "
                            >

                                <div
                                    className="
                                        mx-auto
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-red-500/10
                                    "
                                >
                                    <Icon className="text-3xl text-red-500" />
                                </div>

                                <h3 className="mt-6 text-4xl font-black text-white">

                                    {stat.number}

                                    {stat.suffix}

                                </h3>

                                <p className="mt-3 text-base text-slate-400">
                                    {stat.title}
                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default TransformationStats;