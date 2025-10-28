import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--hero-bg))] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/blog/how-to-attract-first-1000-visitors" className="text-gray-300 hover:text-white transition-colors">Blogs</Link></li>
              <li><Link to="/enterprise" className="text-gray-300 hover:text-white transition-colors">Enterprise</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Lejhro Recruiter</a></li>
            </ul>
          </div>

          {/* Bootcamp */}
          <div>
            <h3 className="font-bold text-lg mb-4">Bootcamp</h3>
            <ul className="space-y-2">
              <li><Link to="/courses" className="text-gray-300 hover:text-white transition-colors">Data Science Bootcamp</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-white transition-colors">Data Analyst Bootcamp</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-white transition-colors">Full Stack Development</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-white transition-colors">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Statement</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-lg mb-4">Connect with us</h3>
            <ul className="space-y-2">
              <li><Link to="/refer-and-earn" className="text-gray-300 hover:text-white transition-colors">Refer and Earn</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="mb-6">
            <h3 className="font-bold text-2xl mb-4">Transform Yourself with Lejhro</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-300">
              <div>
                <h4 className="font-semibold text-white mb-2">Ushering The Era of Upskilling</h4>
                <p className="text-xs leading-relaxed">
                  Back in 2013, Lejhro's founders noticed that the professional world demanded continuous upskilling. 
                  We've always strived to impart quality education through pioneering courses.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">A Flexible and Futuristic Approach</h4>
                <p className="text-xs leading-relaxed">
                  From inception, Lejhro has come a long way with a future-ready approach. 
                  We've helped form a family of people with an ever-learning mindset.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Growth - The Only Constant</h4>
                <p className="text-xs leading-relaxed">
                  We've always strived to bring out-of-the-box innovations to make lives easier by upskilling 
                  professionals. Join us in this revolution!
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center text-gray-400 text-sm">
            © 2025 LEJHRO. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
