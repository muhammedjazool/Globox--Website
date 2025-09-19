import { Card, CardContent } from "./ui/card";
import { MessageSquare, Search, CheckCircle, Truck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Tell Us What You Need",
    description: "Share your product requirements, specifications, and budget with our team."
  },
  {
    step: "02", 
    icon: Search,
    title: "We Source & Quote",
    description: "Our experts find the best suppliers and negotiate competitive prices for you."
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Quality Verification",
    description: "We inspect products and verify suppliers to ensure quality meets your standards."
  },
  {
    step: "04",
    icon: Truck,
    title: "Global Delivery",
    description: "Fast, reliable shipping to your location anywhere in the world."
  }
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Simple, transparent process to get your products sourced and delivered globally
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white relative">
              <CardContent className="p-8">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Ready to get started?</p>
          <div className="flex justify-center">
            <button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium">
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}