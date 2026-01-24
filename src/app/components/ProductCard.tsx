import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
}

export function ProductCard({ id, name, price, rating, image, category }: ProductCardProps) {

    {/* href={`/product/${id}`} */}

  return (
    <Link
       
        href={`#`}
      className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden bg-secondary">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-1">{category}</p>
        <h3 className="text-base font-medium text-card-foreground mb-2 line-clamp-2">{name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-lg font-medium text-accent">${price.toFixed(2)}</p>
          <div className="flex items-center gap-1">
            
            <span className="text-sm text-muted-foreground">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
