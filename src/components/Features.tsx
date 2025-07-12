import { Shield, TrendingUp, Headphones, Users, Settings, BarChart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Expert Installation",
      description: "Professional solar panel installation with 25+ year warranty and certified technicians.",
      color: "text-primary"
    },
    {
      icon: BarChart,
      title: "Real-time Tracking",
      description: "Monitor your energy production and savings with our advanced dashboard analytics.",
      color: "text-secondary"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support with our integrated ticketing system.",
      color: "text-accent"
    },
    {
      icon: Users,
      title: "Admin Management",
      description: "Comprehensive admin panel for employee and customer management.",
      color: "text-primary"
    },
    {
      icon: TrendingUp,
      title: "ROI Optimization",
      description: "Maximize your return on investment with smart energy management solutions.",
      color: "text-secondary"
    },
    {
      icon: Settings,
      title: "Secure Platform",
      description: "Enterprise-grade security with role-based authentication and dashboards.",
      color: "text-accent"
    }
  ];

  return (
    <section className="py-20 bg-gradient-sky relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Why Choose{' '}
            <span className="bg-gradient-solar bg-clip-text text-transparent">
              Susmitha Solar
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We provide comprehensive solar solutions backed by cutting-edge technology, 
            expert installation, and unmatched customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="group hover:shadow-solar transition-all duration-300 hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-border animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="inline-block p-8 bg-gradient-solar shadow-glow border-0 animate-glow">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Go Solar?
            </h3>
            <p className="text-white/90 mb-6 max-w-md">
              Join the clean energy revolution today and start saving on your electricity bills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors duration-300">
                Get Started Today
              </button>
              <button className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-colors duration-300">
                Schedule Consultation
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-primary/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-secondary/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
    </section>
  );
};

export default Features;