import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import AnnouncementBar from "../components/AnnouncementBar";
import Footer from "../components/layout/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0C0D0E] text-[#F3F4F6] selection:bg-[#E59819] selection:text-black">
      {/* Sticky Header: Clean White Navbar + Dark Green Announcement Bar with ZERO gap */}
      <header className="sticky top-0 z-50 w-full shadow-xs">
        <Navbar />
        <AnnouncementBar />
      </header>

      {/* Main Content with NO top padding gap so hero banner connects directly to announcement bar */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <WhatsAppButton />
    </div>
  );
};

export default MainLayout;
