"use client";

import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export interface ProductCardProps {
  id: string;
  brand: string;
  name: string;
  price: string;
  originalPrice?: string;
  imageSrc: string;
  saleLabel?: string;
}

export function ProductCard({
  brand,
  name,
  price,
  originalPrice,
  imageSrc,
  saleLabel,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-slate-200 flex flex-col group">
      {/* Image area */}
      <div className="relative h-56 bg-slate-50 overflow-hidden">
        <Image
          src={imageSrc}
          alt={`${brand} – ${name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
        {saleLabel && (
          <span className="absolute top-2 left-2 bg-brand-teal text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide">
            {saleLabel}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium mb-1">
          {brand}
        </p>
        <p className="text-sm font-medium text-slate-800 leading-snug mb-2 flex-1">
          {name}
        </p>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-brand-purple font-semibold text-sm">{price}</span>
          <span className="text-slate-400 text-xs line-through">{originalPrice}</span>
        </div>
        <Button
          onClick={() => { addToCart(); toast.success(`Added to cart`, { description: name }); }}
          size="sm"
          className="w-full"
          aria-label={`Add ${name} to cart`}
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
}
