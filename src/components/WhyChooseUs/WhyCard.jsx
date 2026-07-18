import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const WhyCard = ({ item, index }) => {
    const Icon = item.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
            }}
            whileHover={{
                y: -8,
                scale: 1.02,
            }}
            className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-slate-900/70
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-red-500/50
        hover:bg-slate-900
      "
        >
            {/* Top Border */}

            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-red-600 via-red-500 to-orange-500 opacity-0 transition duration-300 group-hover:opacity-100" />

            {/* Icon */}

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 text-3xl text-red-500 transition duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Icon />
            </div>

            {/* Title */}

            <h3 className="text-2xl font-bold text-white">
                {item.title}
            </h3>

            {/* Description */}

            <p className="mt-4 text-base leading-8 text-slate-400">
                {item.description}
            </p>

            {/* Button */}

            <button className="mt-6 flex items-center gap-2 font-semibold text-red-500 transition-all duration-300 group-hover:gap-4">
                Learn More

                <FaArrowRight />
            </button>
        </motion.div>
    );
};

export default WhyCard;