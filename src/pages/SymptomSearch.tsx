import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getProducts } from '@/lib/storage';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

const SYMPTOMS = [
  'Headache',
  'Insomnia',
  'Anxiety',
  'Joint Pain',
  'Digestion Issues',
  'Cough',
  'Skin Problems',
  'Fatigue',
  'Stress',
  'Hair Loss',
];

const SymptomSearch = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [matchingProducts, setMatchingProducts] = useState<Product[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSearch = () => {
    if (selectedSymptoms.length === 0) {
      setMatchingProducts([]);
      setSearched(true);
      return;
    }

    const products = getProducts();
    const matches = products.filter(product =>
      product.symptoms.some(symptom => selectedSymptoms.includes(symptom))
    );
    setMatchingProducts(matches);
    setSearched(true);
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-8 shadow-medium">
            <CardHeader>
              <CardTitle className="text-3xl">Symptom-Based Product Search</CardTitle>
              <CardDescription>
                Select your symptoms to find products that may help with your condition
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {SYMPTOMS.map(symptom => (
                  <div key={symptom} className="flex items-center space-x-2">
                    <Checkbox
                      id={symptom}
                      checked={selectedSymptoms.includes(symptom)}
                      onCheckedChange={() => handleSymptomToggle(symptom)}
                    />
                    <Label htmlFor={symptom} className="cursor-pointer">
                      {symptom}
                    </Label>
                  </div>
                ))}
              </div>

              <Button onClick={handleSearch} className="w-full" size="lg">
                Find Products
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {searched && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold mb-4">
                {matchingProducts.length > 0
                  ? `Found ${matchingProducts.length} products`
                  : 'No products found for selected symptoms'}
              </h2>

              {matchingProducts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matchingProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomSearch;
