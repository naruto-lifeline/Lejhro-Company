import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, Share2, DollarSign } from "lucide-react";

const ReferAndEarn = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="py-16 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Refer & Earn</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Share the gift of learning and earn rewards for every successful referral
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Share2 className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Share Your Link</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Share your unique referral link with friends and colleagues
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>They Enroll</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Your referrals sign up for any bootcamp using your link
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Earn Rewards</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get exciting rewards for every successful referral
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-xl mx-auto bg-card border rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Get Your Referral Link</h2>
            <form className="space-y-4">
              <div>
                <Label htmlFor="ref-name">Name</Label>
                <Input id="ref-name" placeholder="Enter your name" />
              </div>
              <div>
                <Label htmlFor="ref-email">Email</Label>
                <Input id="ref-email" type="email" placeholder="Enter your email" />
              </div>
              <div>
                <Label htmlFor="ref-phone">Phone Number</Label>
                <Input id="ref-phone" placeholder="Enter your phone number" />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90">
                Generate Referral Link
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ReferAndEarn;
