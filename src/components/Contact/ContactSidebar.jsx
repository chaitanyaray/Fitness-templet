import { motion } from "framer-motion";
import contactData from "../../data/ContactData";

const ContactSidebar = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
        >
            {/* Coach Image */}

            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-slate-900">

                <img
                    src={contactData.heroImage}
                    alt="Fitness Coach"
                    className="h-[330px] w-full object-cover object-top transition duration-500 hover:scale-105"
                />

            </div>

            {/* Contact Information */}

            <div
                className="
                    rounded-[30px]
                    border
                    border-white/10
                    bg-slate-900/70
                    p-7
                    backdrop-blur-xl
                "
            >

                <h3 className="text-3xl font-black text-white">

                    Contact

                    <span className="block text-red-600">
                        Information
                    </span>

                </h3>

                <div className="mt-8 space-y-6">

                    {contactData.contactCards.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={index}
                                className="flex items-start gap-4"
                            >

                                <div
                                    className="
                                        flex
                                        h-12
                                        w-12
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-red-600/10
                                        text-red-500
                                    "
                                >

                                    <Icon />

                                </div>

                                <div>

                                    <h4 className="font-semibold text-white">

                                        {item.title}

                                    </h4>

                                    <p className="mt-1 text-sm leading-6 text-slate-400">

                                        {item.value}

                                    </p>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </div>

            {/* Social Media */}

            <div
                className="
                    rounded-[30px]
                    border
                    border-white/10
                    bg-slate-900/70
                    p-7
                    backdrop-blur-xl
                "
            >

                <h3 className="text-2xl font-bold text-white">

                    Follow Us

                </h3>

                <div className="mt-6 flex flex-wrap gap-4">

                    {contactData.socialLinks.map((social, index) => {

                        const Icon = social.icon;

                        return (

                            <a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                className="
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-red-600/10
                                    text-red-500
                                    transition-all
                                    duration-300
                                    hover:scale-110
                                    hover:bg-red-600
                                    hover:text-white
                                "
                            >

                                <Icon />

                            </a>

                        );

                    })}

                </div>

            </div>

        </motion.div>
    );
};

export default ContactSidebar;