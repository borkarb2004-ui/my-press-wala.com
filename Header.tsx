import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background border-b border-subtledivider sticky top-0 z-50">
      <div className="max-w-[100rem] mx-auto px-8 md:px-16 py-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
           <Link to="/" className="font-heading text-2xl md:text-3xl text-brandaccent font-bold">
            MY PRESS WALA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="font-paragraph text-base text-foreground hover:text-brandaccent transition-colors">
              Home
            </Link>
            <Link to="/services" className="font-paragraph text-base text-foreground hover:text-brandaccent transition-colors">
              Services
            </Link>
            <Link to="/contact">
              <Button className="bg-brandaccent hover:bg-brandaccent/90 text-primary-foreground font-paragraph">
                Contact
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-6 pb-4 flex flex-col gap-4">
            <Link
              to="/"
              className="font-paragraph text-lg text-foreground hover:text-brandaccent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/services"
              className="font-paragraph text-lg text-foreground hover:text-brandaccent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button className="bg-brandaccent hover:bg-brandaccent/90 text-primary-foreground font-paragraph w-full">
                Contact
              </Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
