import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Search, Handshake, Shield, Truck, Package, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Product Sourcing",
    description: "From electronics and auto parts to building materials and fashion, we source products across all categories."
  },
  {
    icon: Handshake,
    title: "Supplier Negotiation",
    description: "Our strong supplier network in the UAE ensures you get the best market prices."
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "We verify suppliers and inspect products before shipping to ensure quality standards."
  },
  {
    icon: Truck,
    title: "Global Logistics",
    description: "Fast and reliable worldwide delivery to Europe, Asia, Africa, and Russia."
  },
  {
    icon: Package,
    title: "End-to-End Procurement",
    description: "One partner for all your buying needs - from sourcing to delivery."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive procurement solutions designed to streamline your global sourcing needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}