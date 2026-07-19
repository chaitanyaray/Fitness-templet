import { Link } from "react-router-dom";
import logoImg from "../../assets/images/logo.svg";

const Logo = () => {
    return (
        <Link
            to="/"
            className="flex items-center select-none py-1"
        >
            <img
                src={logoImg}
                alt="Hulk Fitness Studio Logo"
                className="h-16 lg:h-[80px] w-auto object-contain transition-transform duration-300 hover:scale-105 premium-logo-filter"
            />
        </Link>
    );
};

export default Logo;