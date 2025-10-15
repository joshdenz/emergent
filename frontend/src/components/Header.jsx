import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, X } from 'lucide-react';

export const Header = ({ transparent = false }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ];

  const headerClass = transparent
    ? 'absolute top-0 left-0 right-0 z-50 bg-transparent text-white'
    : 'sticky top-0 z-50 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-border';

  return (
    <header className={headerClass} data-testid="main-header">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-['Space_Grotesk'] text-xl font-bold" data-testid="logo-link">
            Skyward Visions
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  transparent ? 'text-white hover:text-white/80' : 'text-foreground/80'
                }`}
                data-testid={`nav-${item.label.toLowerCase()}-link`}
              >
                {item.label}
              </Link>
            ))}
            <Button
              onClick={() => navigate('/contact')}
              data-testid="nav-request-quote-button"
              variant={transparent ? "secondary" : "default"}
            >
              Request a Quote
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm" data-testid="mobile-menu-button">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-base font-medium text-foreground/80 hover:text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                    data-testid={`mobile-nav-${item.label.toLowerCase()}-link`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/contact');
                  }}
                  className="w-full"
                  data-testid="mobile-request-quote-button"
                >
                  Request a Quote
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};