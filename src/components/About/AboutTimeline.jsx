import { motion } from "framer-motion";
import {
    FaFlag,
    FaUsers,
    FaExpandArrowsAlt,
    FaAward,
    FaDumbbell,
    FaTrophy,
} from "react-icons/fa";

const timeline = [
    {
        year: "2020",
        title: "Hulk Fitness Studio Founded",
        description:
            "Started with a vision to build a premium fitness community for everyone.",
        icon: FaFlag,
    },
    {
        year: "2021",
        title: "1000+ Members",
        description:
            "Reached our first major milestone with a growing family of fitness enthusiasts.",
        icon: FaUsers,
    },
    {
        year: "2022",
        title: "Facility Expansion",
        description:
            "Expanded the gym with world-class equipment and larger workout areas.",
        icon: FaExpandArrowsAlt,
    },
    {
        year: "2023",
        title: "Certified Trainer Team",
        description:
            "Built a team of highly qualified trainers and nutrition experts.",
        icon: FaAward,
    },
    {
        year: "2024",
        title: "Best Fitness Center Award",
        description:
            "Recognized for excellence in fitness coaching and member satisfaction.",
        icon: FaTrophy,
    },
    {
        year: "2025",
        title: "5000+ Active Members",
        description:
            "One of the fastest-growing premium fitness communities in the region.",
        icon: FaDumbbell,
    },
];

const AboutTimeline = () => {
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
                        Our Journey
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Our Growth
                        <span className="block text-red-600">
                            Through The Years
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every milestone reflects our dedication to helping
                        thousands of people achieve healthier and stronger lives.
                    </p>

                </motion.div>

                {/* Timeline */}

                <div className="relative">

                    {/* Center Line */}

                    <div className="absolute left-8 top-0 h-full w-[3px] bg-red-600/30 md:left-1/2 md:-translate-x-1/2" />

                    <div className="space-y-14">

                        {timeline.map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <motion.div
                                    key={item.year}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.15,
                                    }}
                                    className={`
                                        relative
                                        flex
                                        flex-col
                                        md:flex-row
                                        ${index % 2 === 0
                                            ? "md:flex-row"
                                            : "md:flex-row-reverse"
                                        }
                                        items-center
                                    `}
                                >

                                    {/* Card */}

                                    <div className="w-full md:w-5/12">

                                        <div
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

                                            <span className="text-sm font-semibold uppercase tracking-[3px] text-red-500">
                                                {item.year}
                                            </span>

                                            <h3 className="mt-3 text-2xl font-black text-white">
                                                {item.title}
                                            </h3>

                                            <p className="mt-5 leading-8 text-slate-400">
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Center Icon */}

                                    <div
                                        className="
                                            z-10
                                            my-8
                                            flex
                                            h-20
                                            w-20
                                            items-center
                                            justify-center
                                            rounded-full
                                            border-4
                                            border-slate-950
                                            bg-red-600
                                            text-3xl
                                            text-white
                                            shadow-[0_0_30px_rgba(239,68,68,0.4)]
                                        "
                                    >
                                        <Icon />
                                    </div>

                                    <div className="hidden md:block md:w-5/12" />

                                </motion.div>

                            );

                        })}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default AboutTimeline;