import { Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', variant: 'default' as const },
    { href: '/admin', label: 'Admin Panel', variant: 'secondary' as const },
    { href: '/register', label: 'Register', variant: 'default' as const },
    { href: '/login', label: 'Login', variant: 'outline' as const }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-solar rounded-lg shadow-solar animate-glow">
            <Sun className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-primary">Susmitha Solar</h1>
            <p className="text-sm text-muted-foreground">Clean Energy Solutions</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map((item) => (
            <Button
              key={item.href}
              variant={item.variant}
              asChild
              className="transition-all duration-300 hover:scale-105"
            >
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant={item.variant}
                asChild
                className="w-full justify-start"
              >
                <a href={item.href}>{item.label}</a>
              </Button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;