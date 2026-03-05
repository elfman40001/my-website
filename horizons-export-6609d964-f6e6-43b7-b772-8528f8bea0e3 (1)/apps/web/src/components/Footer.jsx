
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <span className="text-2xl font-bold text-primary">SDT Media</span>
            <p className="mt-4 text-muted-foreground text-sm">
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail size={18} className="text-primary" />
                <a
                  href="mailto:info@sdtmedia.net"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@sdtmedia.net
                </a>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone size={18} className="text-primary" />
                <a
                  href="tel:+249900006123"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +249 900 006 123
                </a>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <MapPin size={18} className="text-primary" />
                <span className="text-sm text-muted-foreground">
                  {t.contact.locationValue}
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t.footer.followHeading}
            </h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
