import { Card, CardContent } from "./ui/card";
import { Globe, MapPin, Users, Building2 } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const networkStats = [
  {
    icon: Building2,
    number: "100+",
    label: "Trusted Suppliers",
    description: "Verified suppliers across UAE and beyond"
  },
  {
    icon: MapPin,
    number: "50+",
    label: "Countries Served",
    description: "Global delivery to Europe, Asia, Africa & Russia"
  },
  {
    icon: Users,
    number: "500+",
    label: "Happy Clients",
    description: "Businesses trust us for their procurement"
  },
  {
    icon: Globe,
    number: "24/7",
    label: "Global Support",
    description: "Round-the-clock assistance worldwide"
  }
];

const regions = [
  { name: "Europe", description: "Fast delivery across EU markets" },
  { name: "Asia", description: "Direct sourcing from manufacturing hubs" },
  { name: "Africa", description: "Growing markets, reliable logistics" },
  { name: "Russia", description: "Specialized trade route expertise" },
  { name: "Middle East", description: "Regional hub operations from Dubai" },
  { name: "Americas", description: "Expanding global reach" }
];

export function GlobalNetworkSection() {
  return (
    <section id="global-network" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Global Network</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connected worldwide with trusted suppliers and efficient logistics to serve businesses globally
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1570106413982-7f2897b8d0c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMG1hcCUyMGdsb2JhbCUyMG5ldHdvcmslMjBjb25uZWN0aW9uc3xlbnwxfHx8fDE3NTc4NTIyODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Global network connections"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {networkStats.map((stat, index) => (
              <Card key={index} className="text-center bg-white">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="font-medium mb-2">{stat.label}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-center mb-8">Regional Coverage</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regions.map((region, index) => (
              <Card key={index} className="bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <div>
                      <h4 className="font-medium">{region.name}</h4>
                      <p className="text-sm text-muted-foreground">{region.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}