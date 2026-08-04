import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--paper))] text-[hsl(var(--ink))]">
      <Navbar />

      {/* Added pt-20 sm:pt-24 to offset the height of the fixed navbar */}
      <main className="flex-1 pt-20 sm:pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;