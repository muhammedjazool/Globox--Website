import { Card, CardContent } from "./ui/card";
import { Car, Building, Smartphone, Shirt, Wrench, ShoppingCart } from "lucide-react";

const industries = [
  {
    icon: Car,
    title: "Automotive & Spare Parts",
    emoji: "🚗"
  },
  {
    icon: Building,
    title: "Construction & Building Materials",
    emoji: "🏗"
  },
  {
    icon: Smartphone,
    title: "Electronics & Technology",
    emoji: "📱"
  },
  {
    icon: Shirt,
    title: "Fashion & Textiles",
    emoji: "👕"
  },
  {
    icon: Wrench,
    title: "Machinery & Tools",
    emoji: "🛠"
  },
  {
    icon: ShoppingCart,
    title: "Food & General Consumer Goods",
    emoji: "🍫"
  }
];

export function IndustriesSection() {
  return (
    <section id="industries" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive sourcing across diverse industry sectors
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow group cursor-pointer">
              <CardContent className="p-6">
                <div className="text-4xl mb-3">{industry.emoji}</div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <industry.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-medium">{industry.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}