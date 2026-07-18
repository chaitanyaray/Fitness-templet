import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";

const ContactForm = () => {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            navigate("/contact-success");
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
                rounded-[32px]
                border
                border-white/10
                bg-slate-900/70
                p-8
                backdrop-blur-xl
            "
        >
            {/* Heading */}

            <h2 className="text-4xl font-black text-white">
                Send Us A Message
            </h2>

            <p className="mt-3 text-slate-400">
                We'd love to hear from you. Fill out the form below and our
                fitness team will contact you as soon as possible.
            </p>

            {/* Form */}

            <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
            >

                {/* Name + Phone */}

                <div className="grid gap-6 md:grid-cols-2">

                    <div>

                        <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-slate-300">
                            Full Name
                        </label>

                        <input
                            type="text"
                            required
                            placeholder="Enter your full name"
                            className="
                                w-full
                                rounded-xl
                                border
                                border-white/10
                                bg-slate-950
                                px-5
                                py-4
                                text-white
                                outline-none
                                transition
                                focus:border-red-500
                            "
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-slate-300">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            required
                            placeholder="Enter phone number"
                            className="
                                w-full
                                rounded-xl
                                border
                                border-white/10
                                bg-slate-950
                                px-5
                                py-4
                                text-white
                                outline-none
                                transition
                                focus:border-red-500
                            "
                        />

                    </div>

                </div>

                {/* Email + Subject */}

                <div className="grid gap-6 md:grid-cols-2">

                    <div>

                        <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-slate-300">
                            Email Address
                        </label>

                        <input
                            type="email"
                            required
                            placeholder="Enter your email"
                            className="
                                w-full
                                rounded-xl
                                border
                                border-white/10
                                bg-slate-950
                                px-5
                                py-4
                                text-white
                                outline-none
                                transition
                                focus:border-red-500
                            "
                        />

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-slate-300">
                            Subject
                        </label>

                        <select
                            className="
                                w-full
                                rounded-xl
                                border
                                border-white/10
                                bg-slate-950
                                px-5
                                py-4
                                text-white
                                outline-none
                                transition
                                focus:border-red-500
                            "
                        >
                            <option>Membership Inquiry</option>
                            <option>Personal Training</option>
                            <option>Nutrition Consultation</option>
                            <option>Corporate Membership</option>
                            <option>General Inquiry</option>
                        </select>

                    </div>

                </div>

                {/* Message */}

                <div>

                    <label className="mb-2 block text-sm font-semibold uppercase tracking-wider text-slate-300">
                        Message
                    </label>

                    <textarea
                        rows="6"
                        required
                        placeholder="Tell us how we can help you..."
                        className="
                            w-full
                            rounded-xl
                            border
                            border-white/10
                            bg-slate-950
                            px-5
                            py-4
                            text-white
                            outline-none
                            resize-none
                            transition
                            focus:border-red-500
                        "
                    />

                </div>

                {/* Submit Button */}

                <button
                    type="submit"
                    disabled={loading}
                    className="
                        flex
                        w-full
                        items-center
                        justify-center
                        rounded-full
                        bg-red-600
                        py-4
                        text-lg
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:bg-red-700
                        disabled:opacity-70
                    "
                >
                    {loading ? (
                        <div className="flex items-center gap-3">
                            <FaSpinner className="animate-spin" />
                            Sending Message...
                        </div>
                    ) : (
                        "Send Message"
                    )}
                </button>

            </form>

        </motion.div>
    );
};

export default ContactForm;