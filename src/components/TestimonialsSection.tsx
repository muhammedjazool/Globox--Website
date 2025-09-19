import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechFlow Solutions",
    location: "London, UK",
    text: "Globox.ae helped us source electronics components at 30% lower costs than our previous suppliers. Their quality assurance process is exceptional.",
    rating: 5,
    industry: "Technology"
  },
  {
    name: "Ahmed Al-Rashid", 
    company: "Construction Plus",
    location: "Riyadh, Saudi Arabia",
    text: "Outstanding service for building materials procurement. They handle everything from sourcing to delivery with complete transparency.",
    rating: 4,
    industry: "Construction"
  },
  {
    name: "Maria Rodriguez",
    company: "Fashion Forward",
    location: "Barcelona, Spain", 
    text: "The team at Globox.ae understands our fashion industry needs perfectly. Fast delivery and competitive prices every time.",
    rating: 5,
    industry: "Fashion"
  },
  {
    name: "Ivan Petrov",
    company: "AutoParts Pro",
    location: "Moscow, Russia",
    text: "Reliable partner for automotive parts sourcing. Their network in UAE gives us access to products we couldn't find elsewhere.",
    rating: 4,
    industry: "Automotive"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by businesses worldwide for reliable global procurement solutions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Quote className="h-8 w-8 text-primary/30 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                    
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                            {testimonial.industry}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Join hundreds of satisfied clients worldwide</p>
          <button className="bg-accent text-accent-foreground px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors font-medium">
            Start Your Success Story
          </button>
        </div>
      </div>
    </section>
  );
}