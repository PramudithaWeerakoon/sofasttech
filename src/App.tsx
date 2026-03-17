import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ScrollToTop } from "./components/ScrollToTop";
import { Footer } from "./components/Footer";
import { Frame } from "./screens/Frame";
import { AboutUs } from "./screens/AboutUs/AboutUs";
import { SuccessStories } from "./screens/SuccessStories/SuccessStories";
import { PrivacyPolicy } from "./screens/PrivacyPolicy/PrivacyPolicy";
import { Terms } from "./screens/Terms/Terms";
import { ContactUs } from "./screens/ContactUs/ContactUs";
import { Projects } from "./screens/Projects/Projects";
import { WebDevelopment } from "./screens/Services/WebDevelopment";
import { MobileAppDevelopment } from "./screens/Services/MobileAppDevelopment";

import { CustomSoftware } from "./screens/Services/CustomSoftware";
import { HowToStart } from "./screens/HowToStart/HowToStart";

export const App = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Frame />} />
                <Route path="/about" element={<><Navbar /><AboutUs /><Footer /></>} />
                <Route path="/success-stories" element={<><Navbar /><SuccessStories /><Footer /></>} />
                <Route path="/privacy-policy" element={<><Navbar /><PrivacyPolicy /><Footer /></>} />
                <Route path="/terms" element={<><Navbar /><Terms /><Footer /></>} />
                <Route path="/contact" element={<><Navbar /><ContactUs /><Footer /></>} />
                <Route path="/projects" element={<><Navbar /><Projects /><Footer /></>} />
                <Route path="/services/web-development" element={<><Navbar /><WebDevelopment /><Footer /></>} />
                <Route path="/services/mobile-app-development" element={<><Navbar /><MobileAppDevelopment /><Footer /></>} />

                <Route path="/services/custom-software" element={<><Navbar /><CustomSoftware /><Footer /></>} />
                <Route path="/how-to-start" element={<><Navbar /><HowToStart /><Footer /></>} />
            </Routes>
        </BrowserRouter>
    );
};
