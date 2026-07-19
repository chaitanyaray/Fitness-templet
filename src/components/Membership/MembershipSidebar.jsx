import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaClock,
    FaPhoneAlt,
    FaUsers,
} from "react-icons/fa";

import MembershipSide from "../../assets/images/membership-side.webp";

const benefits = [
    "Certified Professional Trainers",
    "Modern Imported Equipment",
    "Personalized Workout Plans",
    "Diet & Nutrition Guidance",
    "Flexible Membership Options",
    "Friendly Fitness Community",
];

const MembershipSidebar = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
        >
            {/* Trainer Image */}

            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-900">

                <img
                    src={MembershipSide}
                    alt="Fitness Trainer"
                    className="h-[320px] w-full object-cover transition duration-500 hover:scale-105"
                />

            </div>

            {/* Why Join */}

            <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">

                <h3 className="text-2xl font-black text-white">
                    Why Join
                    <span className="block text-red-600">
                        Hulk Fitness Studio?
                    </span>
                </h3>

                <div className="mt-6 space-y-4">

                    {benefits.map((item, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3"
                        >

                            <FaCheckCircle className="mt-1 text-red-500" />

                            <span className="text-sm leading-6 text-slate-300">
                                {item}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

            {/* Quick Information */}

            <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">

                <h4 className="text-xl font-bold text-white">
                    Quick Information
                </h4>

                <div className="mt-6 space-y-5">

                    <div className="flex items-center gap-4">

                        <FaClock className="text-red-500" />

                        <div>

                            <p className="font-semibold text-white">
                                Working Hours
                            </p>

                            <p className="text-sm text-slate-400">
                                Mon - Sat : 5 AM - 11 PM
                            </p>

                        </div>

                    </div>

                    <div className="flex items-center gap-4">

                        <FaUsers className="text-red-500" />

                        <div>

                            <p className="font-semibold text-white">
                                Active Members
                            </p>

                            <p className="text-sm text-slate-400">
                                500+ Members
                            </p>

                        </div>

                    </div>

                    <div className="flex items-center gap-4">

                        <FaPhoneAlt className="text-red-500" />

                        <div>

                            <p className="font-semibold text-white">
                                Contact
                            </p>

                            <p className="text-sm text-slate-400">
                                +91 90327 06659
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </motion.div>
    );
};

export default MembershipSidebar;