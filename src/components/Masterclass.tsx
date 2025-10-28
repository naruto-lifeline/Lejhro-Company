import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import masterclassImage from "@/assets/masterclass-image.jpg";

const Masterclass = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
          We Have Something For You!
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto bg-card rounded-xl shadow-lg overflow-hidden">
          {/* Left Content */}
          <div className="p-8 space-y-6">
            <div className="flex items-center space-x-2">
              <Bell className="h-8 w-8 text-secondary" />
              <div>
                <div className="text-3xl font-bold text-primary">FREE</div>
                <div className="text-2xl font-bold text-foreground">MASTER CLASS</div>
              </div>
            </div>

            <p className="text-lg text-muted-foreground">
              Stay ahead and fast-track your career trajectory in this digital era
            </p>

            <div className="space-y-3">
              <p className="text-foreground font-medium">
                Explore Free Master classes from Industry Experts
              </p>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Book Free Master Class
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="h-full">
            <img 
              src={masterclassImage} 
              alt="Free Masterclass" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Masterclass;
