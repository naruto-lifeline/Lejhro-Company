import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Masterclass from "@/components/Masterclass";
import BootcampCards from "@/components/BootcampCards";
import AlumniLogos from "@/components/AlumniLogos";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";



const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Masterclass />
      <BootcampCards />
      <AlumniLogos />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
