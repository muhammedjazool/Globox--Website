import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Globox</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Globox is a UAE-based procurement and sourcing company connecting businesses worldwide with trusted suppliers. 
                We help clients find the right products at the best price, manage supplier negotiations, ensure quality, and deliver anywhere across the globe.
              </p>
              <p>
                With strong roots in the UAE's global trade hub, we act as your office in Dubai – so you don't need to travel. 
                Globox makes international procurement simple, transparent, and cost-effective.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Trusted Suppliers</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Countries Served</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1728418609202-d22c20baa9b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMHNreWxpbmUlMjBidXNpbmVzc3xlbnwxfHx8fDE3NTc4NTA2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Dubai business skyline"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}