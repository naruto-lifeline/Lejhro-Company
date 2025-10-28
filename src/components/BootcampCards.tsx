import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, ArrowRight } from "lucide-react";

const bootcamps = [
  {
    title: "Data Science Bootcamp",
    outcome: "Data Scientist, Data Science Expert",
    description: "Python, R, and SQL for data manipulation, statistical analysis, data visualisation, machine learning algorithms, big data technologies.",
    features: ["Agile driven learning approach", "Industry Capstone Projects"],
  },
  {
    title: "Data Analyst Bootcamp",
    outcome: "Data Analytic Professional, Subject Matter Expert",
    description: "Master data analysis techniques, tools, Statistical Analysis and methodologies making you capable of solving complex business problems through data analyst techniques.",
    features: ["Industry Expert Sessions", "Industry capstone project"],
  },
  {
    title: "Full Stack Development Bootcamp",
    outcome: "Full-Stack Developer, Backend Developer",
    description: "Front-end and back-end development, mastering HTML, CSS, JavaScript, databases, server-side languages, and frameworks.",
    features: ["Agile driven learning approach", "Industry Capstone Projects"],
  },
  {
    title: "Digital Marketing Bootcamp",
    outcome: "Digital Marketing Leadership, Digital Marketing Specialist",
    description: "Master SEO, SEM, social media marketing, email marketing, and content strategy. Analyse metrics and optimise campaigns.",
    features: ["Boost Productivity with AI Tools", "Industry capstone project"],
  },
];

const BootcampCards = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Bootcamp</h2>
          <p className="text-lg text-muted-foreground">
            Give a kick-start to your career by developing in demand skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {bootcamps.map((bootcamp, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{bootcamp.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Career Outcome</h4>
                  <p className="text-sm text-muted-foreground">{bootcamp.outcome}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What You Will Learn</h4>
                  <p className="text-sm text-muted-foreground">{bootcamp.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {bootcamp.features.map((feature, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" className="flex items-center gap-2">
                  Read More <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BootcampCards;
