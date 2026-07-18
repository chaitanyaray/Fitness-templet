import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa";

const socialLinks = [
    {
        icon: FaFacebookF,
        url: "https://facebook.com",
        label: "Facebook",
    },
    {
        icon: FaInstagram,
        url: "https://instagram.com",
        label: "Instagram",
    },
    {
        icon: FaLinkedinIn,
        url: "https://linkedin.com",
        label: "LinkedIn",
    },
    {
        icon: FaYoutube,
        url: "https://youtube.com",
        label: "YouTube",
    },
];

const SocialIcons = () => {
    return (
        <div className="mt-10 flex items-center gap-4">

            {socialLinks.map((social) => {

                const Icon = social.icon;

                return (
                    <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="
                            group
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-white/10
                            bg-white/5
                            text-lg
                            text-white
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:scale-110
                            hover:border-red-500
                            hover:bg-red-600
                            hover:shadow-[0_0_25px_rgba(239,68,68,0.45)]
                        "
                    >
                        <Icon className="transition-transform duration-300 group-hover:rotate-6" />
                    </a>
                );

            })}

        </div>
    );
};

export default SocialIcons;