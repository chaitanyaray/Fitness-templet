import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaHome,
    FaDumbbell,
    FaEnvelopeOpenText,
} from "react-icons/fa";

const SuccessActions = ({ type = "contact" }) => {

    const isMembership = type === "membership";

    return (
        <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
                mt-20
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
                bg-slate-900/70
                p-10
                text-center
                backdrop-blur-xl
            "
        >
            {/* Heading */}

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
                What's Next?
            </span>

            <h2 className="mt-6 text-4xl font-black text-white">
                {isMembership ? (
                    <>
                        Get Ready To
                        <span className="block text-red-600">
                            Transform Yourself
                        </span>
                    </>
                ) : (
                    <>
                        Continue Your
                        <span className="block text-red-600">
                            Fitness Journey
                        </span>
                    </>
                )}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                {isMembership
                    ? "Our membership team will contact you shortly. Meanwhile, you can explore our gym facilities and training programs."
                    : "While our team reviews your enquiry, you can explore our membership plans and discover the perfect fitness program for your goals."}
            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

                <Link
                    to="/"
                    className="
                        group
                        flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        px-8
                        py-4
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:border-red-500
                        hover:bg-red-600
                    "
                >
                    <FaHome />

                    Back To Home
                </Link>

                {isMembership ? (
                    <Link
                        to="/contact"
                        className="
                            group
                            flex
                            items-center
                            justify-center
                            gap-3
                            rounded-full
                            bg-red-600
                            px-8
                            py-4
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-700
                        "
                    >
                        <FaEnvelopeOpenText />

                        Contact Us

                        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                ) : (
                    <Link
                        to="/membership"
                        className="
                            group
                            flex
                            items-center
                            justify-center
                            gap-3
                            rounded-full
                            bg-red-600
                            px-8
                            py-4
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-700
                        "
                    >
                        <FaDumbbell />

                        View Membership Plans

                        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                )}

            </div>

            {/* Bottom Note */}

            <div
                className="
                    mt-12
                    rounded-2xl
                    border
                    border-green-500/20
                    bg-green-500/10
                    p-6
                "
            >
                <h3 className="text-xl font-bold text-green-400">
                    Thank You for Choosing Hulk Fitness Studio 💪
                </h3>

                <p className="mt-3 text-slate-300">
                    {isMembership
                        ? "Welcome to the Hulk Fitness Studio family. We can't wait to help you achieve your fitness goals."
                        : "We appreciate your interest in Hulk Fitness Studio. Our team is excited to help you begin your fitness journey."}
                </p>
            </div>

        </motion.section>
    );
};

export default SuccessActions;