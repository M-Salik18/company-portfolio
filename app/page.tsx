import Navbar from "@/components/Navbar";
import EmblemScrollytelling from "@/components/EmblemScrollytelling";
import LandingSections from "@/components/LandingSections";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <Navbar />
      <main id="main-content">
        <EmblemScrollytelling />
        <LandingSections />
      </main>
      <Footer />
    </div>
  );
}
