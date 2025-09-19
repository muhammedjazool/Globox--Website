import { Card, CardContent } from "./ui/card";
import { Plane, Globe, Package, Shield, DollarSign, Check } from "lucide-react";

const benefits = [
  {
    icon: Plane,
    title: "No Travel Needed",
    description: "We manage procurement from UAE, saving you time and money."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Serving clients in Europe, Asia, Africa, and Russia."
  },
  {
    icon: Package,
    title: "All Products, One Partner",
    description: "Source everything through Globox."
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description: "Clear communication and reliable service at every step."
  },
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description: "Strong supplier relations give you the most competitive prices."
  }
];

export function WhyChooseSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose globox.ae?</h2>
          <p className="text-xl text-muted-foreground">
            Your trusted partner for seamless global procurement
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-3 flex items-center justify-center gap-2">
                  <Check className="h-5 w-5 text-green-600" />
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}