import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Frame } from "./screens/Frame";
import { AboutUs } from "./screens/AboutUs/AboutUs";
import { SuccessStories } from "./screens/SuccessStories/SuccessStories";
import { PrivacyPolicy } from "./screens/PrivacyPolicy/PrivacyPolicy";
import { Terms } from "./screens/Terms/Terms";
import { ContactUs } from "./screens/ContactUs/ContactUs";
import { Blog } from "./screens/Blog/Blog";
import { Projects } from "./screens/Projects/Projects";
import { WebDevelopment } from "./screens/Services/WebDevelopment";
import { MobileAppDevelopment } from "./screens/Services/MobileAppDevelopment";
import { CloudSolutions } from "./screens/Services/CloudSolutions";
import { CustomSoftware } from "./screens/Services/CustomSoftware";
import { HowToStart } from "./screens/HowToStart/HowToStart";

export const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Frame />} />
                <Route path="/about" element={<><Navbar /><AboutUs /><Footer /></>} />
                <Route path="/success-stories" element={<><Navbar /><SuccessStories /><Footer /></>} />
                <Route path="/privacy-policy" element={<><Navbar /><PrivacyPolicy /><Footer /></>} />
                <Route path="/terms" element={<><Navbar /><Terms /><Footer /></>} />
                <Route path="/contact" element={<><Navbar /><ContactUs /><Footer /></>} />
                <Route path="/projects" element={<><Navbar /><Projects /><Footer /></>} />
                <Route path="/blog" element={<><Navbar /><Blog /><Footer /></>} />
                <Route path="/services/web-development" element={<><Navbar /><WebDevelopment /><Footer /></>} />
                <Route path="/services/mobile-app-development" element={<><Navbar /><MobileAppDevelopment /><Footer /></>} />
                <Route path="/services/cloud-solutions" element={<><Navbar /><CloudSolutions /><Footer /></>} />
                <Route path="/services/custom-software" element={<><Navbar /><CustomSoftware /><Footer /></>} />
                <Route path="/how-to-start" element={<><Navbar /><HowToStart /><Footer /></>} />
            </Routes>
        </BrowserRouter>
    );
};
