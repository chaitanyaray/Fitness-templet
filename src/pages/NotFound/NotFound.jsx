import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">

            <h1 className="text-8xl font-black text-red-600">
                404
            </h1>

            <p className="mt-4 text-xl">
                Page Not Found
            </p>

            <Link
                to="/"
                className="mt-8 rounded-full bg-red-600 px-8 py-4 font-semibold hover:bg-red-700"
            >
                Back Home
            </Link>

        </div>
    );
};

export default NotFound;