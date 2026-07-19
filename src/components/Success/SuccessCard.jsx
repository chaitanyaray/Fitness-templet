import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaHome,
    FaPhoneAlt,
    FaEnvelope,
} from "react-icons/fa";

import SuccessAnimation from "./SuccessAnimation";

const SuccessCard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
                w-full
                max-w-3xl
                rounded-[40px]
                border
                border-white/10
                bg-slate-900/70
                p-8
                text-center
                backdrop-blur-xl
                md:p-14
            "
        >
            {/* Animation */}

            <SuccessAnimation />

            {/* Heading */}

            <h1 className="mt-10 text-4xl font-black text-white md:text-5xl">
                Registration
                <span className="block text-green-500">
                    Successful
                </span>
            </h1>

            {/* Description */}

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Thank you for choosing
                <span className="font-semibold text-white">
                    {" "}Hulk Fitness Studio{" "}
                </span>
                🎉

                <br /><br />

                Your membership request has been received successfully.

                Our fitness consultant will contact you within
                <span className="font-semibold text-white">
                    {" "}24 hours
                </span>
                to complete your registration.
            </p>

            {/* Information Box */}

            <div
                className="
                    mt-10
                    rounded-3xl
                    border
                    border-green-500/20
                    bg-green-500/10
                    p-6
                "
            >

                <div className="flex items-center justify-center gap-3">

                    <FaPhoneAlt className="text-green-400" />

                    <span className="text-slate-200">
                        Our Team will call you shortly.
                    </span>

                </div>

                <div className="mt-4 flex items-center justify-center gap-3">

                    <FaEnvelope className="text-green-400" />

                    <span className="text-slate-200">
                        A confirmation email will be sent soon.
                    </span>

                </div>

            </div>

            {/* Buttons */}

            <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

                <Link
                    to="/"
                    className="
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
                        transition
                        hover:bg-red-700
                    "
                >
                    <FaHome />

                    Back To Home
                </Link>

                <Link
                    to="/#programs"
                    className="
                        flex
                        items-center
                        justify-center
                        gap-3
                        rounded-full
                        border
                        border-white/20
                        bg-white/10
                        px-8
                        py-4
                        font-semibold
                        text-white
                        transition
                        hover:bg-white
                        hover:text-black
                    "
                >
                    Explore Programs

                    <FaArrowRight />
                </Link>

            </div>

        </motion.div>
    );
};

export default SuccessCard;