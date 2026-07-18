import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ProgramCard = ({ program, index }) => {
    const Icon = program.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
            }}
            whileHover={{ y: -10 }}
            className="group relative h-[460px] overflow-hidden rounded-3xl"
        >
            {/* Background Image */}

            <img
                src={program.image}
                alt={program.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

            {/* Red Glow */}

            <div className="absolute inset-0 bg-red-600/0 transition duration-500 group-hover:bg-red-600/10" />

            {/* Content */}

            <div className="absolute inset-0 flex flex-col justify-end p-8">

                {/* Icon */}

                <div
                    className="
          mb-6
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          border
          border-white/10
          bg-white/10
          text-3xl
          text-red-500
          backdrop-blur-xl
          transition-all
          duration-300
          group-hover:rotate-6
          group-hover:scale-110
        "
                >
                    <Icon />
                </div>

                {/* Title */}

                <h3 className="text-3xl font-black text-white">
                    {program.title}
                </h3>

                {/* Description */}

                <p className="mt-4 text-base leading-7 text-slate-300">
                    {program.description}
                </p>

                {/* Button */}

                <Link
                    to={`/programs/${program.slug}`}
                >
                    Learn More →
                </Link>
            </div>

            {/* Border */}

            <div
                className="
        absolute
        inset-0
        rounded-3xl
        border
        border-white/10
        transition
        duration-300
        group-hover:border-red-500/60
      "
            />
        </motion.div>
    );
};

export default ProgramCard;