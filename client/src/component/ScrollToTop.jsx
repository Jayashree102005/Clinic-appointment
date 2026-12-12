import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGE_TITLES = {
  "/": "CardioCare — Heart & Cardiology Clinic",
  "/about": "CardioCare — About Us",
  "/service": "CardioCare — Cardiac Services",
  "/doctors": "CardioCare — Find Cardiologists",
  "/contact": "CardioCare — Contact & Support",
  "/login": "CardioCare — Login",
  "/signup": "CardioCare — Create Account",
  "/patient-dashboard": "CardioCare — Patient Portal",
  "/doctor-dashboard": "CardioCare — Cardiology Workspace",
  "/admin": "CardioCare — Admin Portal",
  "/medical-records": "CardioCare — Medical Records",
  "/profile": "CardioCare — My Profile",
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.title = PAGE_TITLES[pathname] || "CardioCare — Heart & Cardiology Clinic";
  }, [pathname]);

  return null;
};

export default ScrollToTop;
