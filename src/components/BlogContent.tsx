import { Calendar, Clock, User, Share2, Bookmark, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom"; // ADD THIS IMPORT

const BlogContent = () => {
  const blogSections = [
    {
      title: "Understanding Your Target Audience",
      content: "Before you can attract visitors, you need to know who you're trying to attract. Conduct thorough market research to understand your ideal customer's demographics, interests, pain points, and online behavior."
    },
    {
      title: "Search Engine Optimization (SEO)",
      content: "SEO is crucial for organic growth. Focus on both on-page and off-page SEO strategies. Create high-quality content that answers your audience's questions, optimize your meta tags, and build quality backlinks."
    },
    {
      title: "Content Marketing Strategy",
      content: "Develop a consistent content calendar. Blog posts, videos, infographics, and podcasts can all drive traffic. Focus on providing value rather than just promoting your products."
    },
    {
      title: "Social Media Marketing",
      content: "Choose the right platforms where your target audience spends time. Engage with communities, share valuable content, and run targeted ads to drive traffic to your website."
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Blog Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How to attract the first 1000 visitors to your website?
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-4 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>LEJHRO Bootcamp</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>October 15, 2023</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>5 min read</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {["Marketing", "SEO", "Content Strategy", "Digital Marketing"].map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Bookmark className="h-4 w-4" />
              Save
            </Button>
          </div>
        </div>

        {/* Blog Content */}
        <article className="prose prose-lg max-w-none">
          <div className="space-y-8">
            {/* Introduction */}
            <div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Attracting the first 1000 visitors to your website can feel like a daunting task, especially when you're just starting out. However, with the right strategies and consistent effort, it's an achievable milestone that can set the foundation for sustainable growth.
              </p>
            </div>

            {/* Main Content Sections */}
            {blogSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                <p className="text-gray-700 leading-relaxed">{section.content}</p>
              </div>
            ))}

            {/* Conclusion */}
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Key Takeaways</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Know your audience intimately</li>
                <li>• Invest in SEO from day one</li>
                <li>• Create consistent, valuable content</li>
                <li>• Leverage social media strategically</li>
                <li>• Be patient and track your progress</li>
              </ul>
            </div>
          </div>
        </article>

        {/* CTA Section - FIXED BUTTON */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Boost Your Digital Marketing Skills?</h3>
          <p className="text-gray-600 mb-6">
            Join our Digital Marketing Bootcamp and learn from industry experts
          </p>
          <Link to="/courses"> {/* ADD THIS LINK WRAPPER */}
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Explore Digital Marketing Bootcamp <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogContent;