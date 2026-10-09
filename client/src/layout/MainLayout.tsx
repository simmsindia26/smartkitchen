import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#294536]">
      <Navbar />

      {/* Offset for the fixed navbar */}
      <main className="flex-1 pt-10 sm:pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
