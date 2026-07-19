import { motion } from "framer-motion";
import { FaMapMarkedAlt } from "react-icons/fa";
import contactData from "../../data/ContactData";

const ContactMap = () => {
    return (
        <section className="mt-20">

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >

                {/* Section Heading */}

                <div className="text-center">

                    <span
                        className="
                            inline-flex
                            items-center
                            gap-2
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
                        <FaMapMarkedAlt />

                        Find Us
                    </span>

                    <h2
                        className="
                            mt-6
                            text-4xl
                            font-black
                            text-white
                            md:text-5xl
                        "
                    >
                        Visit Our

                        <span className="block text-red-600">
                            Fitness Center
                        </span>

                    </h2>

                    <p
                        className="
                            mx-auto
                            mt-6
                            max-w-2xl
                            text-lg
                            leading-8
                            text-slate-400
                        "
                    >
                        Visit Hulk Fitness Studio and experience our premium gym,
                        professional trainers and world-class fitness
                        equipment.
                    </p>

                </div>

                {/* Map Card */}

                <div
                    className="
                        mt-14
                        overflow-hidden
                        rounded-[32px]
                        border
                        border-white/10
                        bg-slate-900/70
                        p-3
                        backdrop-blur-xl
                    "
                >

                    <iframe
                        title="Hulk Fitness Studio Location"
                        src={contactData.mapEmbed}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        className="
                            h-[500px]
                            w-full
                            rounded-[24px]
                            border-0
                        "
                    />

                </div>

            </motion.div>

        </section>
    );
};

export default ContactMap;