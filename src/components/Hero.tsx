import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Industry's #1 Online<br />Bootcamp
            </h1>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-lg"><strong>72%</strong> Avg. Salary Hike</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-lg"><strong>200K+</strong> Career Transitions</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-lg"><strong>Top 1%</strong> Industry Experts</span>
              </div>
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold">
              Start Your Journey →
            </Button>
          </div>

          {/* Right Form */}
          <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Book A Live Class, For Free!
            </h2>
            
            <form className="space-y-4">
              <div>
                <Label className="text-sm font-semibold mb-3 block">
                  Your Topic of Interest <span className="text-primary">*</span>
                </Label>
                <RadioGroup defaultValue="data-science" className="grid grid-cols-1 gap-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="data-science" id="data-science" />
                    <Label htmlFor="data-science" className="cursor-pointer">Data Science</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="data-analyst" id="data-analyst" />
                    <Label htmlFor="data-analyst" className="cursor-pointer">Data Analyst</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full-stack" id="full-stack" />
                    <Label htmlFor="full-stack" className="cursor-pointer">Full Stack Development</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="digital-marketing" id="digital-marketing" />
                    <Label htmlFor="digital-marketing" className="cursor-pointer">Digital Marketing</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="name" className="text-sm font-semibold">
                  NAME <span className="text-primary">*</span>
                </Label>
                <Input id="name" placeholder="Enter your name" className="mt-1" />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-semibold">
                  EMAIL <span className="text-primary">*</span>
                </Label>
                <Input id="email" type="email" placeholder="Enter your email" className="mt-1" />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-semibold">
                  PHONE NUMBER <span className="text-primary">*</span>
                </Label>
                <div className="flex gap-2 mt-1">
                  <Input value="+91" disabled className="w-16" />
                  <Input id="phone" placeholder="Enter phone number" className="flex-1" />
                </div>
              </div>

              <div>
                <Label htmlFor="experience" className="text-sm font-semibold">
                  YEARS OF EXPERIENCE <span className="text-primary">*</span>
                </Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select Years of Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="fresher">Fresher</SelectItem>
                    <SelectItem value="1-3">1-3 Years</SelectItem>
                    <SelectItem value="3-7">3-7 Years</SelectItem>
                    <SelectItem value="7+">7+ Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                BOOK FREE LIVE CLASS
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Background Image (Hidden on mobile, visible on desktop) */}
      <div 
        className="hidden lg:block absolute inset-0 opacity-30 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
    </section>
  );
};

export default Hero;
