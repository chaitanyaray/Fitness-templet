import { Link } from "react-router-dom";
import {
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhoneAlt,
} from "react-icons/fa";

import FooterLinks from "./FooterLinks";
import SocialIcons from "./SocialIcons";

const Footer = () => {

    /* Navigation */

    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Programs", href: "/programs" },
        { name: "Trainers", href: "/trainers" },
        { name: "Gallery", href: "/gallery" },
        { name: "Pricing", href: "/pricing" },
        { name: "Membership", href: "/membership" },
        { name: "Contact", href: "/contact" },
    ];

    /* Programs */

    const programs = [
        { name: "Strength Training", href: "/programs" },
        { name: "Cardio Fitness", href: "/programs" },
        { name: "CrossFit", href: "/programs" },
        { name: "Yoga & Wellness", href: "/programs" },
        { name: "Personal Training", href: "/programs" },
    ];

    return (
        <footer className="relative overflow-hidden bg-black">

            {/* Top Border */}

            <div className="h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />

            {/* Background Glow */}

            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            <div className="relative mx-auto max-w-7xl px-6 py-20">

                {/* Grid */}

                <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}

                    <div>

                        <Link to="/" className="inline-block">

                            <h2 className="text-4xl font-black tracking-tight">

                                <span className="text-white">
                                    RAW
                                </span>

                                <span className="text-red-600">
                                    FITNESS
                                </span>

                            </h2>

                        </Link>

                        <p className="mt-6 max-w-[290px] text-base leading-8 text-slate-400">

                            Helping people build stronger bodies,
                            healthier lifestyles and greater confidence
                            through world-class coaching and premium
                            fitness experiences.

                        </p>

                        <SocialIcons />

                    </div>

                    {/* Quick Links */}

                    <FooterLinks
                        title="Quick Links"
                        links={quickLinks}
                    />

                    {/* Programs */}

                    <FooterLinks
                        title="Programs"
                        links={programs}
                    />

                    {/* Contact */}

                    <div>

                        <h3 className="mb-8 text-2xl font-bold text-white">

                            Contact

                        </h3>

                        <div className="space-y-6">

                            <a
                                href="https://maps.google.com/?q=Hyderabad,Telangana,India"
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-start gap-4 text-slate-400 transition hover:text-white"
                            >

                                <FaMapMarkerAlt className="mt-1 text-red-500" />

                                <span>

                                    Hyderabad,
                                    <br />

                                    Telangana,
                                    India

                                </span>

                            </a>

                            <a
                                href="tel:+919876543210"
                                className="group flex items-center gap-4 text-slate-400 transition hover:text-white"
                            >

                                <FaPhoneAlt className="text-red-500" />

                                +91 98765 43210

                            </a>

                            <a
                                href="mailto:info@rawfitness.com"
                                className="group flex items-center gap-4 text-slate-400 transition hover:text-white"
                            >

                                <FaEnvelope className="text-red-500" />

                                info@rawfitness.com

                            </a>

                        </div>

                    </div>

                </div>

                {/* Divider */}

                <div className="my-12 h-px bg-white/10" />

                {/* Bottom */}

                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

                    <p className="text-sm text-slate-500">

                        © 2026

                        <Link
                            to="/"
                            className="ml-2 font-semibold text-white transition hover:text-red-500"
                        >

                            RAWFITNESS

                        </Link>

                        . All Rights Reserved.

                    </p>

                    <div className="flex gap-6 text-sm text-slate-500">

                        <Link
                            to="/contact"
                            className="transition hover:text-red-500"
                        >
                            Support
                        </Link>

                        <Link
                            to="/membership"
                            className="transition hover:text-red-500"
                        >
                            Membership
                        </Link>

                        <Link
                            to="/contact"
                            className="transition hover:text-red-500"
                        >
                            Privacy Policy
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;