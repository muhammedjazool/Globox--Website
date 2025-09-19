import { Button } from "./ui/button";
import { ArrowRight, Globe, MapPin } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-primary/90 text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1621862681400-a2a7321dc1c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjBidXNpbmVzcyUyMGxvZ2lzdGljcyUyMHNoaXBwaW5nfGVufDF8fHx8MTc1Nzg1MDY4NXww&ixlib=rb-4.1.0&q=80&w=1080)`
        }}
      ></div>
      
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-2 mb-6">
            <Globe className="h-6 w-6" />
            <span className="text-sm font-medium">🌍 Global Procurement & Sourcing Partner</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Gateway to
            <span className="block text-accent">Global Procurement</span>
          </h1>
          
          <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 max-w-2xl">
            Connecting businesses worldwide with trusted suppliers. We help you find the right products at the best price, 
            manage negotiations, ensure quality, and deliver anywhere across the globe.
          </p>
          
          <div className="flex items-center gap-4 mb-8">
            <MapPin className="h-5 w-5 text-accent" />
            <span className="text-primary-foreground/90">Based in Dubai, UAE - Acting as your local office</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              Start Sourcing Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}