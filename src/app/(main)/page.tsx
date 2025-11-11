import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-image");

  const pharmacyProducts = products
    .filter(p => categories.find(c => c.slug === p.category)?.type === 'pharmacy')
    .slice(0, 4);

  const supermarketProducts = products
    .filter(p => categories.find(c => c.slug === p.category)?.type === 'supermarket')
    .slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] bg-background">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container h-full flex flex-col items-start justify-center text-white">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 max-w-2xl">
            Your Daily Essentials, Delivered.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-xl">
            Quality pharmacy and supermarket products, right at your doorstep.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/products">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Pharmacy Products */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-bold">
              Featured Pharmacy Items
            </h2>
            <Button asChild variant="ghost">
              <Link href="/products?type=pharmacy">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {pharmacyProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Supermarket Products */}
      <section className="py-12 md:py-20 bg-card">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-headline font-bold">
              Top Supermarket Picks
            </h2>
            <Button asChild variant="ghost">
              <Link href="/products?type=supermarket">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {supermarketProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
