import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { getProducts, saveProduct, updateProduct, deleteProduct } from '@/lib/storage';
import { Product, Seller } from '@/types';
import { toast } from 'sonner';

interface SellerDashboardProps {
  currentUser: Seller;
}

const SellerDashboard = ({ currentUser }: SellerDashboardProps) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [usage, setUsage] = useState('');
  const [source, setSource] = useState('');
  const [traditions, setTraditions] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('');
  const [symptoms, setSymptoms] = useState('');

  useEffect(() => {
    if (currentUser.role !== 'seller') {
      navigate('/');
      return;
    }
    loadProducts();
  }, [currentUser, navigate]);

  const loadProducts = () => {
    const allProducts = getProducts();
    const myProducts = allProducts.filter(p => p.sellerId === currentUser.id);
    setProducts(myProducts);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setIngredients('');
    setUsage('');
    setSource('');
    setTraditions('');
    setImageUrl('');
    setPrice('');
    setCondition('');
    setSymptoms('');
    setEditingProduct(null);
  };

  const handleSubmit = () => {
    if (!name || !description || !price) {
      toast.error('Please fill required fields');
      return;
    }

    const productData = {
      name,
      description,
      ingredients: ingredients.split(',').map(i => i.trim()),
      usage,
      source,
      traditions,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
      price: parseFloat(price),
      condition: condition.split(',').map(c => c.trim()),
      symptoms: symptoms.split(',').map(s => s.trim()),
      sellerId: currentUser.id,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast.success('Product updated successfully!');
    } else {
      const newProduct: Product = {
        ...productData,
        id: `product-${Date.now()}`,
        verified: false,
        rating: 0,
        reviews: [],
        createdAt: new Date().toISOString(),
      };
      saveProduct(newProduct);
      toast.success('Product created successfully!');
    }

    setIsDialogOpen(false);
    resetForm();
    loadProducts();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description);
    setIngredients(product.ingredients.join(', '));
    setUsage(product.usage);
    setSource(product.source);
    setTraditions(product.traditions);
    setImageUrl(product.imageUrl);
    setPrice(product.price.toString());
    setCondition(product.condition.join(', '));
    setSymptoms(product.symptoms.join(', '));
    setIsDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
      toast.success('Product deleted successfully!');
      loadProducts();
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Seller Dashboard</h1>
            <p className="text-muted-foreground">Manage your Ayurvedic products</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" onClick={resetForm}>
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                <DialogDescription>
                  Fill in the details of your Ayurvedic product
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name *</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹) *</Label>
                    <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ingredients">Ingredients (comma-separated)</Label>
                  <Input id="ingredients" value={ingredients} onChange={(e) => setIngredients(e.target.value)} placeholder="Turmeric, Ginger, Ashwagandha" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="usage">Usage Instructions</Label>
                  <Textarea id="usage" value={usage} onChange={(e) => setUsage(e.target.value)} rows={2} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="source">Source/Origin</Label>
                    <Input id="source" value={source} onChange={(e) => setSource(e.target.value)} placeholder="Himalayan region" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="traditions">Traditions</Label>
                    <Input id="traditions" value={traditions} onChange={(e) => setTraditions(e.target.value)} placeholder="Based on Charaka Samhita" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL</Label>
                  <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="condition">Conditions/Benefits (comma-separated)</Label>
                  <Input id="condition" value={condition} onChange={(e) => setCondition(e.target.value)} placeholder="Joint Pain, Inflammation, Digestion" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="symptoms">Symptoms (comma-separated)</Label>
                  <Input id="symptoms" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} placeholder="Headache, Fatigue, Stress" />
                </div>

                <Button onClick={handleSubmit} className="w-full">
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <Card key={product.id}>
                <CardHeader>
                  <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-muted">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-primary">₹{product.price}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant={product.verified ? 'default' : 'secondary'}>
                        {product.verified ? 'Verified' : 'Pending Verification'}
                      </Badge>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(product)} className="flex-1">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(product.id)} className="flex-1">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-xl text-muted-foreground mb-4">No products yet</p>
              <p className="text-muted-foreground">Start by adding your first Ayurvedic product</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;
