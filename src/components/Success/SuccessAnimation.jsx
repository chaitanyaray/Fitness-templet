import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const SuccessAnimation = () => {
    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 180,
                damping: 12,
            }}
            className="flex justify-center"
        >
            <div
                className="
                    flex
                    h-28
                    w-28
                    items-center
                    justify-center
                    rounded-full
                    bg-green-500
                    shadow-[0_0_40px_rgba(34,197,94,0.45)]
                "
            >
                <FaCheck className="text-5xl text-white" />
            </div>
        </motion.div>
    );
};

export default SuccessAnimation;