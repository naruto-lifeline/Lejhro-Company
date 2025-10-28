import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">LEJHRO</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/courses" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Courses
            </Link>
            {/* FIX: Change to Link pointing to blog route */}
            <Link 
              to="/blog/how-to-attract-first-1000-visitors" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Blogs
            </Link>
            <Link 
              to="/refer-and-earn" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Refer And Earn
            </Link>
            <Link 
              to="/free-masterclass" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Free Masterclass
            </Link>
            <Link 
              to="/enterprise" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Enterprise
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link 
              to="/courses" 
              className="block text-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            {/* FIX: Change to Link for mobile */}
            <Link 
              to="/blog/how-to-attract-first-1000-visitors" 
              className="block text-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Blogs
            </Link>
            <Link 
              to="/refer-and-earn" 
              className="block text-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Refer And Earn
            </Link>
            <Link 
              to="/free-masterclass" 
              className="block text-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Free Masterclass
            </Link>
            <Link 
              to="/enterprise" 
              className="block text-foreground hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Enterprise
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;