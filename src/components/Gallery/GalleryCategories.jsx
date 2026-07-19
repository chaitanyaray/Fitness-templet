import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaHeartbeat,
    FaRunning,
    FaUsers,
    FaFire,
    FaSpa,
} from "react-icons/fa";

const categories = [
    {
        id: 1,
        icon: FaDumbbell,
        title: "Strength Zone",
        description:
            "Premium free weights, squat racks, benches, and strength machines designed for muscle building.",
    },
    {
        id: 2,
        icon: FaHeartbeat,
        title: "Cardio Area",
        description:
            "Modern treadmills, bikes, rowing machines, and ellipticals for endurance and heart health.",
    },
    {
        id: 3,
        icon: FaFire,
        title: "CrossFit Arena",
        description:
            "High-intensity training space equipped with battle ropes, sleds, kettlebells, and rigs.",
    },
    {
        id: 4,
        icon: FaRunning,
        title: "Functional Training",
        description:
            "Dedicated area for agility, balance, mobility, and athletic performance workouts.",
    },
    {
        id: 5,
        icon: FaSpa,
        title: "Recovery Zone",
        description:
            "Stretching and recovery area designed to improve flexibility and reduce muscle fatigue.",
    },
    {
        id: 6,
        icon: FaUsers,
        title: "Group Classes",
        description:
            "Energetic fitness classes including HIIT, Yoga, Zumba, and Bootcamp sessions.",
    },
];

const GalleryCategories = () => {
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
                        Explore Our Gym
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Discover Every
                        <span className="block text-red-600">
                            Training Zone
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Every area of Hulk Fitness Studio is thoughtfully designed to
                        provide the best possible training experience,
                        regardless of your fitness goals.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {categories.map((item, index) => {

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

            </div>

        </section>
    );
};

export default GalleryCategories;