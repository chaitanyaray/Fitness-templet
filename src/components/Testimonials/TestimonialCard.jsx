import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TestimonialCard = ({ testimonial, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
            }}
            whileHover={{
                y: -10,
                scale: 1.02,
            }}
            className="
        group
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-slate-900/70
        p-8
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-red-500/40
      "
        >
            {/* Quote */}

            <FaQuoteLeft className="mb-6 text-5xl text-red-600/30 transition duration-300 group-hover:text-red-500" />

            {/* Rating */}

            <div className="mb-6 flex gap-1 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} />
                ))}
            </div>

            {/* Review */}

            <p className="leading-8 text-slate-300">
                "{testimonial.review}"
            </p>

            {/* Divider */}

            <div className="my-8 h-px bg-white/10" />

            {/* User */}

            <div className="flex items-center gap-4">

                {/* Avatar */}

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-xl font-bold text-white">
                    {testimonial.name.charAt(0)}
                </div>

                <div>

                    <h4 className="text-xl font-bold text-white">
                        {testimonial.name}
                    </h4>

                    <p className="text-sm text-slate-400">
                        {testimonial.role}
                    </p>

                </div>

            </div>

            {/* Glow */}

            <div className="absolute inset-0 rounded-[32px] bg-red-600/0 transition duration-500 group-hover:bg-red-600/5" />
        </motion.div>
    );
};

export default TestimonialCard;