import { motion } from "framer-motion";
import {
    FaInstagram,
    FaFacebookF,
    FaLinkedinIn,
    FaAward,
    FaDumbbell,
    FaHeartbeat,
} from "react-icons/fa";

import Trainer1 from "../../assets/images/trainer-1.png";
import Trainer2 from "../../assets/images/trainer-2.png";
import Trainer3 from "../../assets/images/trainer-3.png";
import Trainer4 from "../../assets/images/trainer-4.png";

const trainers = [
    {
        id: 1,
        image: Trainer1,
        name: "John Carter",
        role: "Strength Coach",
        experience: "8+ Years",
        speciality: "Strength Training",
        icon: FaDumbbell,
    },
    {
        id: 2,
        image: Trainer2,
        name: "Sophia Wilson",
        role: "Fitness Coach",
        experience: "6+ Years",
        speciality: "Weight Loss",
        icon: FaHeartbeat,
    },
    {
        id: 3,
        image: Trainer3,
        name: "David Miller",
        role: "CrossFit Coach",
        experience: "10+ Years",
        speciality: "CrossFit",
        icon: FaAward,
    },
    {
        id: 4,
        image: Trainer4,
        name: "Emma Johnson",
        role: "Yoga Instructor",
        experience: "7+ Years",
        speciality: "Yoga & Mobility",
        icon: FaHeartbeat,
    },
];

const TrainersGrid = () => {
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

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Meet Our Team
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Certified Fitness

                        <span className="block text-red-600">
                            Professionals
                        </span>

                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Our experienced coaches are passionate about helping
                        every member achieve lasting fitness results.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

                    {trainers.map((trainer, index) => {

                        const Icon = trainer.icon;

                        return (

                            <motion.div
                                key={trainer.id}
                                initial={{ opacity: 0, y: 50 }}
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
                                    rounded-[30px]
                                    border
                                    border-white/10
                                    bg-slate-900
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                "
                            >

                                {/* Image */}

                                <div
                                    className="
                                        flex
                                        h-[360px]
                                        items-end
                                        justify-center
                                        overflow-hidden
                                        bg-gradient-to-b
                                        from-slate-800
                                        to-slate-900
                                    "
                                >

                                    <img
                                        src={trainer.image}
                                        alt={trainer.name}
                                        className="
                                            h-[320px]
                                            w-auto
                                            object-contain
                                            transition-all
                                            duration-500
                                            group-hover:scale-105
                                        "
                                    />

                                </div>

                                {/* Content */}

                                <div className="p-7">

                                    <div className="flex items-center gap-3">

                                        <Icon className="text-xl text-red-500" />

                                        <span className="text-sm uppercase tracking-[3px] text-red-400">
                                            {trainer.role}
                                        </span>

                                    </div>

                                    <h3 className="mt-4 text-2xl font-black text-white">
                                        {trainer.name}
                                    </h3>

                                    <div className="mt-6 space-y-3">

                                        <div className="flex justify-between">

                                            <span className="text-slate-400">
                                                Experience
                                            </span>

                                            <span className="font-semibold text-white">
                                                {trainer.experience}
                                            </span>

                                        </div>

                                        <div className="flex justify-between">

                                            <span className="text-slate-400">
                                                Expertise
                                            </span>

                                            <span className="font-semibold text-white">
                                                {trainer.speciality}
                                            </span>

                                        </div>

                                    </div>

                                    {/* Social */}

                                    <div className="mt-8 flex gap-4">

                                        {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Social, i) => (

                                            <button
                                                key={i}
                                                className="
                                                    flex
                                                    h-10
                                                    w-10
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

                                                <Social />

                                            </button>

                                        ))}

                                    </div>

                                </div>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default TrainersGrid;