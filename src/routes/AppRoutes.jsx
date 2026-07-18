import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/Common/ScrollToTop";
import MainLayout from "../layouts/MainLayout";

/* Home */

import Home from "../pages/Home/Home";

/* Main Pages */

import About from "../pages/About/About";
import Programs from "../pages/Programs/ProgramsPage";
import Trainers from "../pages/Trainers/Trainers";
import Gallery from "../pages/Gallery/Gallery";
import Pricing from "../pages/Pricing/Pricing";
import Membership from "../pages/Membership/Membership";
import Contact from "../pages/Contact/Contact";

/* Success Pages */

import Success from "../pages/Success/Success";
import ContactSuccess from "../pages/ContactSuccess/ContactSuccess";

/* Error */

import NotFound from "../pages/NotFound/NotFound";

const AppRoutes = () => {
    return (
        <BrowserRouter>

            <ScrollToTop />

            <Routes>

                <Route element={<MainLayout />}>

                    {/* Home */}

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    {/* Main Pages */}

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/programs"
                        element={<Programs />}
                    />

                    <Route
                        path="/trainers"
                        element={<Trainers />}
                    />

                    <Route
                        path="/gallery"
                        element={<Gallery />}
                    />

                    <Route
                        path="/pricing"
                        element={<Pricing />}
                    />

                    <Route
                        path="/membership"
                        element={<Membership />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />

                    {/* Success */}

                    <Route
                        path="/success"
                        element={<Success />}
                    />

                    <Route
                        path="/contact-success"
                        element={<ContactSuccess />}
                    />

                </Route>

                {/* 404 */}

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoutes;