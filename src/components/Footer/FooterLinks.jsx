import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const FooterLinks = ({ title, links }) => {
    return (
        <div className="w-full">

            {/* Heading */}

            <h3 className="mb-8 text-3xl font-bold text-white">
                {title}
            </h3>

            {/* Links */}

            <ul className="space-y-5">

                {links.map((link) => (

                    <li key={link.name}>

                        <Link
                            to={link.href}
                            className="
                                group
                                inline-flex
                                items-center
                                gap-3
                                text-lg
                                text-slate-400
                                transition-all
                                duration-300
                                hover:text-red-500
                            "
                        >

                            <FaArrowRight
                                className="
                                    -ml-6
                                    opacity-0
                                    transition-all
                                    duration-300
                                    group-hover:ml-0
                                    group-hover:opacity-100
                                "
                            />

                            <span
                                className="
                                    transition-all
                                    duration-300
                                    group-hover:translate-x-1
                                "
                            >
                                {link.name}
                            </span>

                        </Link>

                    </li>

                ))}

            </ul>

        </div>
    );
};

export default FooterLinks;