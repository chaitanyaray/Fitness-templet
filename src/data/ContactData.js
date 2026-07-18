import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa";

import ContactCoach from "../assets/images/contact-coach.webp";

const contactData = {
    heroImage: ContactCoach,

    gymName: "RAWFITNESS",

    address: "Madhapur, Hyderabad, Telangana, India",

    phone: "+91 98765 43210",

    whatsapp: "+91 98765 43210",

    email: "info@rawfitness.com",

    website: "www.rawfitness.com",

    workingHours: [
        {
            day: "Monday - Friday",
            time: "5:00 AM - 11:00 PM",
        },
        {
            day: "Saturday",
            time: "6:00 AM - 10:00 PM",
        },
        {
            day: "Sunday",
            time: "7:00 AM - 8:00 PM",
        },
    ],

    socialLinks: [
        {
            name: "Facebook",
            icon: FaFacebookF,
            url: "https://facebook.com",
        },
        {
            name: "Instagram",
            icon: FaInstagram,
            url: "https://instagram.com",
        },
        {
            name: "LinkedIn",
            icon: FaLinkedinIn,
            url: "https://linkedin.com",
        },
        {
            name: "YouTube",
            icon: FaYoutube,
            url: "https://youtube.com",
        },
    ],

    contactCards: [
        {
            icon: FaMapMarkerAlt,
            title: "Gym Address",
            value: "Madhapur, Hyderabad, Telangana",
        },
        {
            icon: FaPhoneAlt,
            title: "Call Us",
            value: "+91 98765 43210",
        },
        {
            icon: FaEnvelope,
            title: "Email",
            value: "info@rawfitness.com",
        },
        {
            icon: FaClock,
            title: "Working Hours",
            value: "Mon - Sun | 5:00 AM - 11:00 PM",
        },
    ],

    mapEmbed:
        "https://www.google.com/maps?q=Madhapur,Hyderabad&output=embed",
};

export default contactData;
