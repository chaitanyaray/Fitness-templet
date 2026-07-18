import { motion } from "framer-motion";
import { FaAward, FaDumbbell, FaUsers } from "react-icons/fa";

const stats = [
    {
        id: 1,
        icon: <FaUsers />,
        number: "500+",
        title: "Happy Members",
    },
    {
        id: 2,
        icon: <FaDumbbell />,
        number: "15+",
        title: "Expert Trainers",
    },
    {
        id: 3,
        icon: <FaAward />,
        number: "10+",
        title: "Years Experience",
    },
];

const HeroStats = () => {
    return (
        <div
            className="
                mt-14
                grid
                max-w-2xl
                grid-cols-1
                gap-5
                sm:grid-cols-3
            "
        >
            {stats.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.5 + index * 0.15,
                    }}
                    whileHover={{
                        y: -8,
                        scale: 1.03,
                    }}
                    className="
                        group
                        rounded-3xl
                        border
                        border-white/10
                        bg-white/5
                        p-6
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:border-red-500/40
                        hover:bg-white/10
                    "
                >
                    <div
                        className="
                            mb-5
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            bg-red-600/15
                            text-2xl
                            text-red-500
                            transition-all
                            duration-300
                            group-hover:rotate-6
                            group-hover:scale-110
                        "
                    >
                        {item.icon}
                    </div>

                    <h3 className="text-4xl font-black text-white">
                        {item.number}
                    </h3>

                    <p className="mt-2 text-sm tracking-wide text-slate-400">
                        {item.title}
                    </p>
                </motion.div>
            ))}
        </div>
    );
};

export default HeroStats;