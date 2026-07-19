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

    gymName: "Hulk Fitness Studio",

    address: "Classic Homes, and, Don Bosco School Road, behind Janapriya Metropolis, Sultan Nagar, Gouthampuri Colony, Erragadda, Hyderabad, Telangana 500114",

    phone: "+91 90327 06659",

    whatsapp: "+91 90327 06659",

    email: "info@hulkfitnessstudio.com",

    website: "www.hulkfitnessstudio.com",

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
            value: "Classic Homes, Don Bosco School Road, Erragadda, Hyderabad, 500114",
        },
        {
            icon: FaPhoneAlt,
            title: "Call Us",
            value: "+91 90327 06659",
        },
        {
            icon: FaEnvelope,
            title: "Email",
            value: "info@hulkfitnessstudio.com",
        },
        {
            icon: FaClock,
            title: "Working Hours",
            value: "Mon - Sun | 5:00 AM - 11:00 PM",
        },
    ],

    mapEmbed:
        "https://www.google.com/maps?q=Classic+Homes+Don+Bosco+School+Road+Erragadda+Hyderabad&output=embed",
};

export default contactData;
