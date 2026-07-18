import ContactHero from "../../components/Contact/ContactHero";
import ContactForm from "../../components/Contact/ContactForm";
import ContactSidebar from "../../components/Contact/ContactSidebar";
import ContactMap from "../../components/Contact/ContactMap";
import ContactFAQ from "../../components/Contact/ContactFAQ";

const Contact = () => {

    return (
        <>
            {/* Hero */}

            <ContactHero />

            {/* Contact Section */}

            <section className="bg-slate-950 py-14">

                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* Information Bar */}

                    <div
                        className="
                            mb-10
                            grid
                            gap-4
                            rounded-3xl
                            border
                            border-white/10
                            bg-slate-900/60
                            p-5
                            text-center
                            backdrop-blur-xl
                            md:grid-cols-4
                        "
                    >

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Free Consultation
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Speak with our fitness experts
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Quick Response
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                We usually reply within minutes
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Certified Trainers
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Professional fitness guidance
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Flexible Membership
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Plans for every fitness goal
                            </p>

                        </div>

                    </div>

                    {/* Form + Sidebar */}

                    <div className="grid items-start gap-8 lg:grid-cols-5">

                        <div className="lg:col-span-3">

                            <ContactForm />

                        </div>

                        <div className="lg:col-span-2">

                            <ContactSidebar />

                        </div>

                    </div>

                    {/* Google Map */}

                    <ContactMap />

                    {/* FAQ */}

                    <ContactFAQ />

                </div>

            </section>

        </>
    );
};

export default Contact;