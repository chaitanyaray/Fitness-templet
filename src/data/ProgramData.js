import StrengthImg from "../assets/images/strength.webp";
import CardioImg from "../assets/images/cardio.webp";
import CrossfitImg from "../assets/images/crossfit.webp";
import YogaImg from "../assets/images/yoga.webp";
import WeightlossImg from "../assets/images/weightloss.webp";
import PersonalImg from "../assets/images/personal.webp";

import {
    FaDumbbell,
    FaHeartbeat,
    FaFire,
    FaLeaf,
    FaRunning,
    FaUserTie,
} from "react-icons/fa";

const programData = [
    {
        id: 1,
        title: "Strength Training",
        description:
            "Build muscle, increase strength and improve your overall physique with professional guidance.",
        image: StrengthImg,
        icon: FaDumbbell,
    },

    {
        id: 2,
        title: "Cardio Fitness",
        description:
            "Burn calories, improve endurance and strengthen your heart with modern cardio workouts.",
        image: CardioImg,
        icon: FaHeartbeat,
    },

    {
        id: 3,
        title: "CrossFit",
        description:
            "High-intensity functional training designed to improve speed, strength and stamina.",
        image: CrossfitImg,
        icon: FaFire,
    },

    {
        id: 4,
        title: "Yoga & Flexibility",
        description:
            "Improve flexibility, posture, balance and reduce stress through guided yoga sessions.",
        image: YogaImg,
        icon: FaLeaf,
    },

    {
        id: 5,
        title: "Weight Loss",
        description:
            "Personalized fat-loss programs combining cardio, strength training and nutrition.",
        image: WeightlossImg,
        icon: FaRunning,
    },

    {
        id: 6,
        title: "Personal Training",
        description:
            "One-on-one coaching with customized workout plans to help you achieve faster results.",
        image: PersonalImg,
        icon: FaUserTie,
    },
];

export default programData;
