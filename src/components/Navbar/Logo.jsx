import { Link } from "react-router-dom";

const Logo = () => {
    return (
        <Link
            to="/"
            className="flex items-center select-none"
        >
            <h1 className="select-none text-[42px] font-black tracking-[-1px] leading-none">
                <span className="text-white">RAW</span>
                <span className="text-red-600">FITNESS</span>
            </h1>
        </Link>
    );
};

export default Logo;