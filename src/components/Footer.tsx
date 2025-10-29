import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              Cawnpore <span className="text-accent">Engineering</span>
            </h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Building Excellence Since 1978. A registered partnership firm delivering
              turnkey engineering and construction solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/services" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Services
              </Link>
              <Link to="/projects" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Projects
              </Link>
              <Link to="/about" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                About Us
              </Link>
              <Link to="/certifications" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Certifications
              </Link>
              <Link to="/contact" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="mailto:cawnporekknpp@gmail.com" className="hover:text-accent transition-colors">
                    cawnporekknpp@gmail.com
                  </a>
                  <br />
                  <a href="mailto:cawnporechry@rediffmail.com" className="hover:text-accent transition-colors">
                    cawnporechry@rediffmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary-foreground">Site Office:</p>
                  <p>Kudankulam P.O., Tirunelveli District, Tamil Nadu - 627106</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary-foreground">Head Office:</p>
                  <p>Padipurakal Building, Thrickodithanam P.O, Changanacherry, Kerala - 685105</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Cawnpore Engineering and Construction. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
