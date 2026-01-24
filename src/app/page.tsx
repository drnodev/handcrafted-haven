import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "./components/ProductCard";

export default function Home() {


const featuredProducts = [
  {
    id: '1',
    name: 'Handcrafted Ceramic Bowl',
    price: 45.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1761062404254-8e19c9e77d6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMHBvdHRlcnklMjBjZXJhbWljfGVufDF8fHx8MTc2ODY4NzYwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pottery',
  },
  {
    id: '2',
    name: 'Wooden Serving Tray',
    price: 68.00,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1661873482206-4e2fa0ba455d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHdvb2RlbiUyMGNyYWZ0fGVufDF8fHx8MTc2ODY3MTUyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Woodwork',
  },
  {
    id: '3',
    name: 'Handwoven Textile Throw',
    price: 89.50,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1768515308722-593dfc9f6386?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwaGFuZHdvdmVuJTIwdGV4dGlsZXxlbnwxfHx8fDE3Njg2ODc2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Textiles',
  },
  {
    id: '4',
    name: 'Artisan Jewelry Set',
    price: 125.00,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1619605401830-5430fea8d41b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGpld2VscnklMjBjcmFmdHxlbnwxfHx8fDE3Njg2NTE1Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Jewelry',
  },
];

  return (
    <div>
      <main>
        {/* Hero Section */}
      <section className=" border-b border-border border-[#ccc2b8]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-foreground mb-6">
              Discover Unique Handcrafted Treasures
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8">
              Supporting artisans and makers from around the world. Every piece tells a story, crafted with care and
              passion.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#ee5b2b] text-[#f8f6f6]  hover:opacity-90 transition-colors"
            >
              <span>Explore Collection</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12l14 0" />
                <path d="M15 16l4 -4" />
                <path d="M15 8l4 4" />
              </svg>
            </Link>
          </div>
        </div>
      </section>


       {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 ">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Handpicked selections from our artisan community</p>
          </div>
          <Link
            href="/products"
            className=" hover:text-[#ee5b2b] hover:bg-[#ee5b2b]/10 py-2 px-4 rounded-sm transition-colors flex items-center gap-1"
          >
            <span>View all</span>
            
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>


      {/* About Section */}
      <section className="bg-muted border-y border-border border-[#ccc2b8]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Handcrafted Haven connects talented artisans with people who appreciate the beauty of handmade goods.
              Each product is carefully curated to ensure quality, authenticity, and a story worth sharing.
            </p>
          </div>
        </div>
      </section>


      </main>
    </div>
  );
}
