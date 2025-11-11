"use client";

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { products, categories } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import type { Category } from '@/lib/types';

function ProductFilters({ 
  productType, 
  onFilterChange,
  allCategories,
  maxPrice 
}: { 
  productType: 'pharmacy' | 'supermarket',
  onFilterChange: (filters: any) => void,
  allCategories: Category[],
  maxPrice: number
}) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  const handleCategoryChange = (slug: string, checked: boolean) => {
    const newCategories = checked
      ? [...selectedCategories, slug]
      : selectedCategories.filter(c => c !== slug);
    setSelectedCategories(newCategories);
    onFilterChange({ categories: newCategories, priceRange });
  };
  
  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
  };
  
  const handlePriceCommit = (value: number[]) => {
    onFilterChange({ categories: selectedCategories, priceRange: value });
  };

  const filteredCategories = allCategories.filter(c => c.type === productType);

  return (
    <Card className="p-6">
      <h3 className="font-headline font-semibold mb-4 text-lg">Filters</h3>
      <div>
        <h4 className="font-semibold mb-3">Category</h4>
        <div className="space-y-2">
          {filteredCategories.map(category => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox 
                id={category.slug} 
                onCheckedChange={(checked) => handleCategoryChange(category.slug, !!checked)}
              />
              <Label htmlFor={category.slug}>{category.name}</Label>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <h4 className="font-semibold mb-3">Price Range</h4>
        <Slider 
          min={0}
          max={maxPrice}
          step={100}
          value={priceRange}
          onValueChange={handlePriceChange}
          onValueCommit={handlePriceCommit}
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <span>₦{priceRange[0]}</span>
          <span>₦{priceRange[1]}</span>
        </div>
      </div>
    </Card>
  );
}


export default function ProductsPage() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type') || 'supermarket';
  const productType = typeParam === 'pharmacy' ? 'pharmacy' : 'supermarket';

  const [filters, setFilters] = useState({ categories: [], priceRange: [0, 10000] });

  const maxPrice = useMemo(() => Math.max(...products.map(p => p.price), 10000), []);
  
  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const category = categories.find(c => c.slug === product.category);
      if (category?.type !== productType) return false;

      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      
      const [minPrice, maxPrice] = filters.priceRange;
      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }

      return true;
    });
  }, [productType, filters]);

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-headline font-bold mb-6 capitalize">{productType}</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <ProductFilters 
            productType={productType}
            onFilterChange={handleFilterChange}
            allCategories={categories}
            maxPrice={maxPrice}
          />
        </aside>
        <main className="md:col-span-3">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-semibold">No Products Found</h2>
              <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
