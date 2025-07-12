import { ArrowRight, Battery, Leaf, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import solarHero from '@/assets/solar-hero.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${solarHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Leaf className="h-4 w-4" />
            Clean Energy Revolution
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold text-primary mb-6 leading-tight">
            Power Your Future with{' '}
            <span className="bg-gradient-solar bg-clip-text text-transparent">
              Solar Energy
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Transform your home with cutting-edge solar technology. 
            Join thousands of satisfied customers who've already made the switch to sustainable energy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" variant="solar" className="group">
              Get Free Quote
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg">
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-border shadow-solar animate-float">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-card-foreground">99%</h3>
            </div>
            <p className="text-muted-foreground text-sm">System Efficiency</p>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-border shadow-nature animate-float" style={{ animationDelay: '1s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Battery className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold text-card-foreground">25+</h3>
            </div>
            <p className="text-muted-foreground text-sm">Years Warranty</p>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-border shadow-solar animate-float sm:col-span-2" style={{ animationDelay: '2s' }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Leaf className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-card-foreground">1000+ Homes Powered</h3>
            </div>
            <p className="text-muted-foreground text-sm">Contributing to a greener planet every day</p>
          </Card>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-accent/20 rounded-full animate-float opacity-60"></div>
      <div className="absolute bottom-40 left-10 w-16 h-16 bg-primary/20 rounded-full animate-float opacity-40" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 right-10 w-12 h-12 bg-secondary/20 rounded-full animate-float opacity-50" style={{ animationDelay: '1.5s' }}></div>
    </section>
  );
};

export default Hero;