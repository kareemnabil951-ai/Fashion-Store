import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShoppingBag, 
  Menu, 
  Search, 
  User, 
  ArrowRight, 
  Star 
} from "lucide-react";
import { useState } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Wool Coat",
    price: "$289.00",
    category: "Outerwear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Pleated Midi Skirt",
    price: "$120.00",
    category: "Bottoms",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Cashmere Turtleneck",
    price: "$195.00",
    category: "Knitwear",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Leather Ankle Boots",
    price: "$340.00",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
            <a href="/" className="text-2xl font-serif font-bold tracking-tighter">
              MODERNE.
            </a>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">New Arrivals</a>
            <a href="#" className="hover:text-primary transition-colors">Collection</a>
            <a href="#" className="hover:text-primary transition-colors">Accessories</a>
            <a href="#" className="hover:text-primary transition-colors">Editorial</a>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/10 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Fashion" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-20 pt-20">
          <div className="max-w-2xl text-white">
            <p className="text-sm md:text-base font-medium mb-4 tracking-widest uppercase fade-in">Spring / Summer 2025</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight fade-in-up">
              Effortless <br/> Elegance
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-lg fade-in-up delay-100">
              Discover the new collection defined by clean lines, premium fabrics, and timeless silhouettes.
            </p>
            <Button size="lg" className="rounded-none px-8 py-6 text-base bg-white text-black hover:bg-white/90 border-none fade-in-up delay-200">
              Shop Collection <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-2">Curated Picks</h2>
              <p className="text-muted-foreground">Essentials for the modern wardrobe.</p>
            </div>
            <Button variant="link" className="text-primary hidden md:flex">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button className="w-full bg-white/90 text-black hover:bg-white backdrop-blur-sm">
                      Add to Cart
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <span className="font-medium">{product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop" 
                alt="Editorial"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:pl-12">
              <span className="text-sm font-medium text-primary/60 uppercase tracking-widest mb-4 block">Sustainable Fashion</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Consciously Crafted</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our commitment to sustainability goes beyond materials. We work with artisans who share our values of quality, fairness, and longevity. Every piece is designed to last a lifetime, not just a season.
              </p>
              <Button variant="outline" size="lg" className="rounded-none px-8">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 border-t">
        <div className="container mx-auto px-4 text-center max-w-xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Join the List</h2>
          <p className="text-muted-foreground mb-8">
            Sign up for exclusive access to new arrivals, events, and styling tips.
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-4 py-3 bg-background border focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Button size="lg" className="rounded-none px-8">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">MODERNE.</h3>
              <p className="text-primary-foreground/70">
                Redefining contemporary fashion with timeless elegance and sustainable practices.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Shop</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><a href="#" className="hover:text-white">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white">Women</a></li>
                <li><a href="#" className="hover:text-white">Men</a></li>
                <li><a href="#" className="hover:text-white">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Sustainability</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Returns & Exchanges</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 text-center text-primary-foreground/50 text-sm">
            © 2025 Moderne Fashion Store. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
