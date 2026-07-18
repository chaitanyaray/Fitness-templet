import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaInstagram,
    FaFacebookF,
    FaLinkedinIn,
    FaAward,
} from "react-icons/fa";

import Trainer1 from "../../assets/images/trainer-1.png";
import Trainer2 from "../../assets/images/trainer-2.png";
import Trainer3 from "../../assets/images/trainer-3.png";

const trainers = [
    {
        id: 1,
        image: Trainer1,
        name: "John Carter",
        role: "Strength Coach",
        experience: "8+ Years",
    },
    {
        id: 2,
        image: Trainer2,
        name: "Sophia Wilson",
        role: "Fitness Coach",
        experience: "6+ Years",
    },
    {
        id: 3,
        image: Trainer3,
        name: "David Miller",
        role: "CrossFit Coach",
        experience: "10+ Years",
    },
];

const FeaturedTrainers = () => {
    return (
        <section
            id="trainers"
            className="bg-slate-950 py-24"
        >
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
                        Meet Our Coaches
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Expert Trainers
                        <span className="block text-red-600">
                            Dedicated To Your Success
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Our experienced fitness professionals provide
                        personalized coaching and motivation to help
                        you reach your goals.
                    </p>
                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {trainers.map((trainer, index) => (

                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.15,
                            }}
                            whileHover={{
                                y: -10,
                            }}
                            className="
                                group
                                overflow-hidden
                                rounded-[32px]
                                border
                                border-white/10
                                bg-slate-900
                                transition-all
                                duration-300
                                hover:border-red-500
                                hover:shadow-[0_25px_60px_rgba(239,68,68,0.18)]
                            "
                        >

                            {/* Image */}

                            <div
                                className="
                                    relative
                                    flex
                                    h-[430px]
                                    items-end
                                    justify-center
                                    overflow-hidden
                                    bg-gradient-to-b
                                    from-slate-900
                                    to-slate-950
                                "
                            >

                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="
                                        relative
                                        z-10
                                        h-[360px]
                                        w-auto
                                        object-contain
                                        transition-all
                                        duration-700
                                        group-hover:scale-105
                                    "
                                />

                            </div>

                            {/* Content */}

                            <div className="p-8">

                                <span className="text-sm uppercase tracking-[3px] text-red-500">
                                    {trainer.role}
                                </span>

                                <h3 className="mt-3 text-2xl font-black text-white">
                                    {trainer.name}
                                </h3>

                                <div
                                    className="
                                        mt-5
                                        inline-flex
                                        items-center
                                        gap-2
                                        rounded-full
                                        border
                                        border-red-500/20
                                        bg-red-500/10
                                        px-4
                                        py-2
                                    "
                                >
                                    <FaAward className="text-red-500" />

                                    <span className="text-sm text-white">
                                        {trainer.experience} Experience
                                    </span>
                                </div>

                                {/* Social */}

                                <div className="mt-8 flex gap-4">

                                    {[FaFacebookF, FaInstagram, FaLinkedinIn].map(
                                        (Icon, i) => (

                                            <button
                                                key={i}
                                                className="
                                                    flex
                                                    h-11
                                                    w-11
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    border
                                                    border-white/10
                                                    bg-white/5
                                                    text-white
                                                    transition-all
                                                    duration-300
                                                    hover:border-red-500
                                                    hover:bg-red-600
                                                "
                                            >
                                                <Icon />
                                            </button>

                                        )
                                    )}

                                </div>

                            </div>

                        </motion.div>

                    ))}

                </div>

                {/* Button */}

                <div className="mt-16 text-center">

                    <Link
                        to="/trainers"
                        className="
                            inline-flex
                            items-center
                            gap-3
                            rounded-full
                            bg-red-600
                            px-8
                            py-4
                            text-lg
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-700
                        "
                    >
                        Meet All Trainers

                        <FaArrowRight />
                    </Link>

                </div>

            </div>
        </section>
    );
};

export default FeaturedTrainers;