import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Leaf, Shield, Users, BookOpen, Mail, Phone, MapPin, Calendar, Facebook, Instagram, Twitter, Linkedin, Package, Truck, Award, Heart } from 'lucide-react';
import heroImage from '@/assets/hero-wellness.jpg';
import herbsImage from '@/assets/ayurvedic-herbs.jpg';
import productsImage from '@/assets/products-premium.jpg';
import heroAyurvedaImage from '@/assets/hero-ayurveda-enhanced.jpg';
import customer1 from '@/assets/customer-1.jpg';
import customer2 from '@/assets/customer-2.jpg';
import customer3 from '@/assets/customer-3.jpg';
import { getProducts, getBlogPosts } from '@/lib/storage';
import ProductCard from '@/components/ProductCard';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import ContactNewsletter from '@/components/ContactNewsletter';

const Home = () => {
  const featuredProducts = getProducts().slice(0, 3);
  const featuredBlogs = getBlogPosts(true).slice(0, 3);
  
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      image: customer1,
      rating: 5,
      text: 'The Ashwagandha extract has completely transformed my energy levels. I feel more balanced and less stressed. Genuine Ayurvedic products!',
    },
    {
      name: 'Priya Sharma',
      image: customer2,
      rating: 5,
      text: 'I have been using the Turmeric powder for 3 months and my joint pain has significantly reduced. The quality is exceptional and delivery was prompt.',
    },
    {
      name: 'Anand Rao',
      image: customer3,
      rating: 5,
      text: 'As someone who values traditional medicine, I am impressed by the authenticity and effectiveness of these products. Highly recommended!',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Aesthetic Background */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Enhanced background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#A8C686] via-[#F5F5DC] to-[#3B7A57] opacity-60">
          <div className="absolute inset-0" style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'multiply'
          }} />
        </div>
        {/* Organic shapes overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#3B7A57] rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '0s' }} />
          <div className="absolute top-40 right-20 w-96 h-96 bg-[#A8C686] rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-[#F5F5DC] rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        {/* Content overlay with aesthetic touch */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 hero-title drop-shadow-lg" style={{ 
            textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Discover Authentic Ayurvedic Wellness
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-6 md:mb-8 animate-fade-in drop-shadow-md" style={{ animationDelay: '0.2s' }}>
            Connect with trusted local manufacturers for traditional healing products
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/products">
              <Button size="lg" className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 shadow-elevated hover:shadow-3d hover:scale-105 transition-all bg-[#3B7A57] hover:bg-[#2f6244] text-white border-0">
                Explore Products
              </Button>
            </Link>
            <Link to="/symptom-search">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base md:text-lg px-6 md:px-8 shadow-medium hover:shadow-elevated hover:scale-105 transition-all border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white/50">
                Find by Symptoms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 animate-fade-in section-title">Why Choose Prana Ayurveda?</h2>
          <p className="text-lg md:text-xl text-center text-muted-foreground mb-8 md:mb-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>Experience the power of authentic Ayurvedic healing</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center card-3d hover:shadow-elevated transition-all hover-float group">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 float-animation shadow-soft group-hover:shadow-medium transition-all">
                  <Leaf className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Natural Products</h3>
                <p className="text-muted-foreground">
                  100% natural Ayurvedic products sourced from traditional manufacturers
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center card-3d hover:shadow-elevated transition-all hover-float group">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 float-animation shadow-soft group-hover:shadow-medium transition-all" style={{ animationDelay: '0.2s' }}>
                  <Shield className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verified Authenticity</h3>
                <p className="text-muted-foreground">
                  Every product is certified and verified by our expert team
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center card-3d hover:shadow-elevated transition-all hover-float group">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 float-animation shadow-soft group-hover:shadow-medium transition-all" style={{ animationDelay: '0.4s' }}>
                  <Users className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Direct Connection</h3>
                <p className="text-muted-foreground">
                  Connect directly with local Ayurvedic manufacturers
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center card-3d hover:shadow-elevated transition-all hover-float group">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 float-animation shadow-soft group-hover:shadow-medium transition-all" style={{ animationDelay: '0.6s' }}>
                  <BookOpen className="w-10 h-10 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Educational Content</h3>
                <p className="text-muted-foreground">
                  Learn about Ayurvedic traditions and wellness practices
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section with Carousel */}
      <section id="reviews" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Trusted by thousands across India
            </p>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold">Featured Products</h2>
              <Link to="/products">
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Section */}
      {featuredBlogs.length > 0 && (
        <section className="py-20 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2">Ayurvedic Wisdom</h2>
                <p className="text-xl text-muted-foreground">Learn from ancient healing traditions</p>
              </div>
              <Link to="/blog">
                <Button variant="outline">View All Articles</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredBlogs.map((post, index) => (
                <Link key={post.id} to={`/blog/${post.id}`}>
                  <Card className="overflow-hidden card-3d hover:shadow-elevated h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <CardContent className="pt-6">
                      <div className="flex items-center text-sm text-muted-foreground mb-3">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.createdAt).toLocaleDateString()}
                      </div>
                      <h3 className="text-xl font-semibold mb-3 line-clamp-2">{post.title}</h3>
                      <p className="text-muted-foreground line-clamp-3">{post.content}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us - Image Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Premium Quality You Can Trust</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Every product in our collection is carefully sourced from certified Ayurvedic manufacturers 
                who follow traditional practices while maintaining the highest quality standards.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">100% Authentic</h3>
                    <p className="text-muted-foreground">All products are verified and certified by experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Fast Delivery</h3>
                    <p className="text-muted-foreground">Quick and secure shipping across India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Expert Approved</h3>
                    <p className="text-muted-foreground">Recommended by Ayurvedic practitioners</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                <img 
                  src={herbsImage} 
                  alt="Premium Ayurvedic Herbs" 
                  className="rounded-2xl shadow-elevated w-full h-[500px] object-cover card-3d"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-elevated animate-pulse">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm">Premium Products</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Banner */}
      <section className="py-20 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="relative">
                <img 
                  src={productsImage} 
                  alt="Authentic Ayurvedic Products" 
                  className="rounded-2xl shadow-elevated w-full h-[500px] object-cover card-3d"
                />
                <div className="absolute top-6 right-6 bg-accent text-accent-foreground p-4 rounded-xl shadow-medium">
                  <Heart className="w-8 h-8 fill-current" />
                </div>
              </div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Traditional Healing, Modern Convenience</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Experience the ancient wisdom of Ayurveda delivered right to your doorstep. 
                Our curated selection combines time-tested remedies with contemporary quality standards.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all card-3d">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Natural Ingredients</div>
                </div>
                <div className="text-center p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all card-3d">
                  <div className="text-3xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all card-3d">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Expert Sellers</div>
                </div>
                <div className="text-center p-6 bg-card rounded-xl shadow-soft hover:shadow-medium transition-all card-3d">
                  <div className="text-3xl font-bold text-primary mb-2">4.8★</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image Banner */}
      <section className="relative h-[400px] overflow-hidden">
        <img 
          src={heroAyurvedaImage} 
          alt="Ayurvedic Wellness Journey" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Begin Your Wellness Journey Today
              </h2>
              <p className="text-xl text-white/90 mb-6">
                Discover holistic healing with our authentic Ayurvedic collection
              </p>
              <Link to="/products">
                <Button size="lg" className="shadow-elevated hover:shadow-3d hover:scale-105">
                  Explore All Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Newsletter Section */}
      <ContactNewsletter />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary pulse-glow relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-6 animate-fade-in">
            Are You an Ayurvedic Manufacturer?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Join our marketplace and connect with customers seeking authentic Ayurvedic products
          </p>
          <Link to="/auth?type=seller">
            <Button size="lg" variant="secondary" className="text-lg px-8 shadow-elevated hover:shadow-3d hover:scale-105 transition-all animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Register as Seller
            </Button>
          </Link>
        </div>
      </section>

      {/* Enhanced Footer with Animations */}
      <footer className="bg-foreground text-background border-t animate-fade-in">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-soft group-hover:shadow-medium transition-all group-hover:scale-110">
                  <span className="text-primary-foreground font-bold text-lg">P</span>
                </div>
                <span className="text-xl font-bold">Prana Ayurveda</span>
              </div>
              <p className="text-background/70">
                Your trusted marketplace for authentic Ayurvedic products and traditional healing wisdom.
              </p>
              <div className="flex space-x-3 pt-2">
                <a href="#" className="social-icon text-background/70" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="social-icon text-background/70" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="social-icon text-background/70" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="social-icon text-background/70" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/products" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/symptom-search" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Find by Symptoms
                  </Link>
                </li>
                <li>
                  <a href="#reviews" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">For Sellers</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/auth?type=seller" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Register as Seller
                  </Link>
                </li>
                <li>
                  <Link to="/seller-dashboard" className="text-background/70 hover:text-background transition-colors story-link inline-block">
                    Seller Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start group">
                  <Mail className="w-5 h-5 mr-2 text-primary mt-0.5 transition-transform group-hover:scale-110" />
                  <a href="mailto:contact@pranaayurveda.com" className="text-background/70 hover:text-background transition-colors">
                    contact@pranaayurveda.com
                  </a>
                </li>
                <li className="flex items-start group">
                  <Phone className="w-5 h-5 mr-2 text-primary mt-0.5 transition-transform group-hover:scale-110" />
                  <a href="tel:+919876543210" className="text-background/70 hover:text-background transition-colors">
                    +91 98765 43210
                  </a>
                </li>
                <li className="flex items-start group">
                  <MapPin className="w-5 h-5 mr-2 text-primary mt-0.5 transition-transform group-hover:scale-110" />
                  <span className="text-background/70">123 Wellness Street, Mumbai, Maharashtra, India</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>&copy; {new Date().getFullYear()} Prana Ayurveda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
