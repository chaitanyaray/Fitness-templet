import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaClipboardCheck,
    FaHeadset,
    FaDumbbell,
    FaUserCheck,
    FaIdCard,
} from "react-icons/fa";

const contactSteps = [
    {
        id: 1,
        title: "Message Received",
        description: "Your enquiry has been successfully submitted to our team.",
        icon: FaCheckCircle,
    },
    {
        id: 2,
        title: "Team Review",
        description: "Our fitness experts will carefully review your requirements.",
        icon: FaClipboardCheck,
    },
    {
        id: 3,
        title: "Consultation",
        description: "We'll contact you within 24 hours to discuss the best plan.",
        icon: FaHeadset,
    },
    {
        id: 4,
        title: "Start Your Journey",
        description: "Begin your fitness transformation with Hulk Fitness Studio.",
        icon: FaDumbbell,
    },
];

const membershipSteps = [
    {
        id: 1,
        title: "Registration Received",
        description: "We've successfully received your membership registration.",
        icon: FaCheckCircle,
    },
    {
        id: 2,
        title: "Membership Verification",
        description: "Our team will verify your submitted information.",
        icon: FaClipboardCheck,
    },
    {
        id: 3,
        title: "Welcome Call",
        description: "Our membership advisor will contact you within 24 hours.",
        icon: FaUserCheck,
    },
    {
        id: 4,
        title: "Membership Activated",
        description: "Receive your membership card and start training.",
        icon: FaIdCard,
    },
];

const SuccessStats = ({ type = "contact" }) => {

    const steps =
        type === "membership"
            ? membershipSteps
            : contactSteps;

    return (
        <section className="mt-20">

            {/* Heading */}

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-14 text-center"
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
                        tracking-[3px]
                        text-red-400
                    "
                >
                    What Happens Next?
                </span>

                <h2 className="mt-6 text-4xl font-black text-white">
                    Our Simple Process
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
                    We keep everything simple and transparent so you'll always
                    know what happens after your submission.
                </p>

            </motion.div>

            {/* Cards */}

            <div className="grid gap-8 md:grid-cols-2">

                {steps.map((step, index) => {

                    const Icon = step.icon;

                    return (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.15,
                            }}
                            whileHover={{ y: -8 }}
                            className="
                                group
                                rounded-3xl
                                border
                                border-white/10
                                bg-slate-900/60
                                p-8
                                backdrop-blur-xl
                                transition-all
                                duration-300
                                hover:border-red-500/30
                            "
                        >

                            <div
                                className="
                                    flex
                                    h-16
                                    w-16
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    bg-red-600/15
                                    text-3xl
                                    text-red-500
                                    transition
                                    duration-300
                                    group-hover:scale-110
                                "
                            >
                                <Icon />
                            </div>

                            <div className="mt-6">

                                <span className="text-sm font-semibold uppercase tracking-[3px] text-red-500">
                                    Step {step.id}
                                </span>

                                <h3 className="mt-2 text-2xl font-bold text-white">
                                    {step.title}
                                </h3>

                                <p className="mt-4 leading-7 text-slate-400">
                                    {step.description}
                                </p>

                            </div>

                        </motion.div>
                    );

                })}

            </div>

        </section>
    );
};

export default SuccessStats;