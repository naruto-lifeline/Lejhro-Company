import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Masterclass from "@/components/Masterclass";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users } from "lucide-react";

const upcomingClasses = [
  {
    title: "Introduction to Data Science",
    date: "March 15, 2025",
    time: "6:00 PM - 7:30 PM IST",
    instructor: "Dr. Rajesh Kumar",
    seats: "Limited seats available",
  },
  {
    title: "Full Stack Development Masterclass",
    date: "March 18, 2025",
    time: "7:00 PM - 8:30 PM IST",
    instructor: "Priya Sharma",
    seats: "Limited seats available",
  },
  {
    title: "Digital Marketing Strategies",
    date: "March 20, 2025",
    time: "6:00 PM - 7:30 PM IST",
    instructor: "Amit Verma",
    seats: "Limited seats available",
  },
  {
    title: "Data Analytics for Beginners",
    date: "March 22, 2025",
    time: "5:00 PM - 6:30 PM IST",
    instructor: "Sneha Patel",
    seats: "Limited seats available",
  },
];

const FreeMasterclass = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-16 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Free Masterclass</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Learn from industry experts and fast-track your career with our free masterclasses
          </p>
        </div>
      </section>

      <Masterclass />

      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Upcoming Masterclasses</h2>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {upcomingClasses.map((masterclass, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{masterclass.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">{masterclass.date}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm">{masterclass.time}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="text-sm">Instructor: {masterclass.instructor}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full">
                      {masterclass.seats}
                    </span>
                  </div>
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/90">
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FreeMasterclass;
