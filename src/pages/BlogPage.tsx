import Navbar from "@/components/Navbar";
import BlogContent from "@/components/BlogContent";
import Footer from "@/components/Footer";

const BlogPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <BlogContent />
      <Footer />
    </div>
  );
};

export default BlogPage;