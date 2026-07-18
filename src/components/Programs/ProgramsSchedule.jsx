import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaHeartbeat,
    FaFire,
    FaLeaf,
    FaRunning,
    FaUserTie,
    FaSpa,
} from "react-icons/fa";

const schedule = [
    {
        day: "Monday",
        title: "Strength Training",
        time: "06:00 AM - 09:00 PM",
        icon: FaDumbbell,
    },
    {
        day: "Tuesday",
        title: "Cardio Fitness",
        time: "06:00 AM - 09:00 PM",
        icon: FaHeartbeat,
    },
    {
        day: "Wednesday",
        title: "CrossFit",
        time: "07:00 AM - 08:00 PM",
        icon: FaFire,
    },
    {
        day: "Thursday",
        title: "Yoga & Flexibility",
        time: "06:00 AM - 08:00 PM",
        icon: FaLeaf,
    },
    {
        day: "Friday",
        title: "Weight Loss",
        time: "06:00 AM - 09:00 PM",
        icon: FaRunning,
    },
    {
        day: "Saturday",
        title: "Personal Training",
        time: "08:00 AM - 07:00 PM",
        icon: FaUserTie,
    },
    {
        day: "Sunday",
        title: "Recovery & Stretching",
        time: "08:00 AM - 01:00 PM",
        icon: FaSpa,
    },
];

const ProgramsSchedule = () => {
    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-16 max-w-3xl text-center"
                >
                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Weekly Schedule
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Weekly Training
                        <span className="block text-red-600">
                            Schedule
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Plan your workouts with our structured weekly fitness
                        schedule designed for every fitness level.
                    </p>
                </motion.div>

                {/* Schedule */}

                <div className="space-y-5">

                    {schedule.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={item.day}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.08,
                                }}
                                whileHover={{
                                    scale: 1.01,
                                }}
                                className="
                                    flex
                                    flex-col
                                    gap-5
                                    rounded-3xl
                                    border
                                    border-white/10
                                    bg-slate-950
                                    p-6
                                    transition-all
                                    duration-300
                                    hover:border-red-500
                                    md:flex-row
                                    md:items-center
                                    md:justify-between
                                "
                            >

                                <div className="flex items-center gap-5">

                                    <div
                                        className="
                                            flex
                                            h-16
                                            w-16
                                            items-center
                                            justify-center
                                            rounded-2xl
                                            bg-red-600/10
                                            text-3xl
                                            text-red-500
                                        "
                                    >
                                        <Icon />
                                    </div>

                                    <div>

                                        <h3 className="text-2xl font-bold text-white">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-slate-400">
                                            {item.day}
                                        </p>

                                    </div>

                                </div>

                                <span
                                    className="
                                        rounded-full
                                        border
                                        border-red-500/30
                                        bg-red-500/10
                                        px-6
                                        py-3
                                        text-sm
                                        font-semibold
                                        text-red-400
                                    "
                                >
                                    {item.time}
                                </span>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
};

export default ProgramsSchedule;