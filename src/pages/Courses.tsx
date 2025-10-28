import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BootcampCards from "@/components/BootcampCards";

const Courses = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-16 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Courses</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Transform your career with industry-leading bootcamps designed by experts
          </p>
        </div>
      </section>

      <BootcampCards />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Bootcamps?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">72%</div>
              <p className="text-muted-foreground">Average Salary Hike</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">200K+</div>
              <p className="text-muted-foreground">Career Transitions</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">Top 1%</div>
              <p className="text-muted-foreground">Industry Experts</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Courses;
