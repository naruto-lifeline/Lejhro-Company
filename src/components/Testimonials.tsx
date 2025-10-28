import { Card, CardContent } from "@/components/ui/card";
import { Star, Linkedin } from "lucide-react";

const testimonials = [
  {
    name: "Madhav Narayan",
    bootcamp: "Full Stack Software Development Bootcamp",
    text: "Lejhro's Full Stack Development Bootcamp transformed my career with an immersive learning experience.",
    linkedin: "https://www.linkedin.com/in/madhav-narayan-khullar/",
  },
  {
    name: "Rajeev Sharma",
    bootcamp: "Data Science & Analytics Bootcamp",
    text: "Lejhro's Data Science Bootcamp gave me expert knowledge, hands-on experience, and made me job-ready.",
    linkedin: "https://www.linkedin.com/in/rajeev-sharma-ds/",
  },
  {
    name: "Meeraja M",
    bootcamp: "Data Analyst Bootcamp",
    text: "My journey with Lejhro was nothing short of transforming me into an accomplished Data Analyst with a cutting-edge teaching curriculum and experience overall.",
    linkedin: "https://www.linkedin.com/in/meeraja-mohandas-694729214/",
  },
  {
    name: "Vivency Grover",
    bootcamp: "Digital Marketing Bootcamp",
    text: "I appreciate the learning experience provided by Lejhro wherein they helped me upskill in Digital Marketing through practical sessions and not just rote learning.",
    linkedin: "https://www.linkedin.com/in/vivencygrover/",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Meet the people who made it to the top companies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <a
                    href={testimonial.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>

                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-xs text-primary font-medium mt-1">{testimonial.bootcamp}</p>
                </div>

                <p className="text-sm text-muted-foreground">{testimonial.text}</p>

                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
