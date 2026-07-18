import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const JoinButton = ({
    children = "Join Now",
    className = "",
    showIcon = true,
    closeMenu,
}) => {
    return (
        <Link
            to="/membership"
            onClick={closeMenu}
            className={`
                inline-flex
                items-center
                justify-center
                gap-2
                whitespace-nowrap
                ${className}
            `}
        >
            <span>{children}</span>

            {showIcon && (
                <FaArrowRight
                    className="
                        text-sm
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                    "
                />
            )}
        </Link>
    );
};

export default JoinButton;