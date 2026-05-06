import { ProductCard, type ProductCardProps } from "./ProductCard";

const products: ProductCardProps[] = [
  {
    id: "1",
    brand: "ageLOC",
    name: "Pure Pineapple Brightening Serum",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/f5f3ff/6B21A8?text=Serum",
    saleLabel: "SALE",
  },
  {
    id: "2",
    brand: "ageLOC",
    name: "LumiSpa iO Facial Treatment",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/ecfdf5/065f46?text=LumiSpa",
    saleLabel: "SALE",
  },
  {
    id: "3",
    brand: "Nu Skin",
    name: "Nutricentials Bioadaptive Moisturiser",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/eff6ff/1e40af?text=Moisturiser",
    saleLabel: "SALE",
  },
  {
    id: "4",
    brand: "Nu Skin",
    name: "AP-24 Whitening Fluoride Toothpaste",
    price: "$14.00",
    originalPrice: "$35.00",
    imageSrc: "https://placehold.co/300x300/fff7ed/92400e?text=Toothpaste",
  },
];

export function ProductGrid() {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section heading */}
        <div className="text-center mb-10">
          <h2 className="font-lexend font-bold text-2xl sm:text-3xl text-brand-purple-dark inline-flex items-center gap-3">
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
            Most Popular Products
            <span className="h-px w-10 bg-brand-teal hidden sm:block" />
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
