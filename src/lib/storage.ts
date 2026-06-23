import { User, Seller, Product, Message, BlogPost, Review, SellerReview } from '@/types';

// Initialize default admin user if not exists
const initializeAdmin = () => {
  const users = getUsers();
  const adminExists = users.some(u => u.role === 'admin');
  
  if (!adminExists) {
    const admin: User = {
      id: 'admin-1',
      name: 'Admin',
      email: 'admin@pranaayurveda.com',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    };
    users.push(admin);
    localStorage.setItem('users', JSON.stringify(users));
  }
};

// User Management
export const getUsers = (): (User | Seller)[] => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User | Seller) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

export const updateUser = (userId: string, updates: Partial<User | Seller>) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem('users', JSON.stringify(users));
  }
};

export const loginUser = (email: string, password: string): (User | Seller) | null => {
  initializeAdmin();
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  // Check if seller is approved
  if (user && user.role === 'seller') {
    const seller = user as Seller;
    if (seller.status !== 'approved') {
      return null; // Unapproved sellers cannot login
    }
  }
  
  return user || null;
};

// Product Management
export const getProducts = (): Product[] => {
  const products = localStorage.getItem('products');
  return products ? JSON.parse(products) : [];
};

export const saveProduct = (product: Product) => {
  const products = getProducts();
  products.push(product);
  localStorage.setItem('products', JSON.stringify(products));
};

export const updateProduct = (productId: string, updates: Partial<Product>) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === productId);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    localStorage.setItem('products', JSON.stringify(products));
  }
};

export const deleteProduct = (productId: string) => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== productId);
  localStorage.setItem('products', JSON.stringify(filtered));
};

// Message Management
export const getMessages = (userId: string): Message[] => {
  const messages = localStorage.getItem('messages');
  const allMessages: Message[] = messages ? JSON.parse(messages) : [];
  return allMessages.filter(m => m.senderId === userId || m.recipientId === userId);
};

export const sendMessage = (message: Message) => {
  const messages = localStorage.getItem('messages');
  const allMessages: Message[] = messages ? JSON.parse(messages) : [];
  allMessages.push(message);
  localStorage.setItem('messages', JSON.stringify(allMessages));
};

export const markMessageAsRead = (messageId: string) => {
  const messages = localStorage.getItem('messages');
  const allMessages: Message[] = messages ? JSON.parse(messages) : [];
  const index = allMessages.findIndex(m => m.id === messageId);
  if (index !== -1) {
    allMessages[index].read = true;
    localStorage.setItem('messages', JSON.stringify(allMessages));
  }
};

// Blog Management
export const getBlogPosts = (publishedOnly = true): BlogPost[] => {
  const posts = localStorage.getItem('blogPosts');
  const allPosts: BlogPost[] = posts ? JSON.parse(posts) : [];
  return publishedOnly ? allPosts.filter(p => p.published) : allPosts;
};

export const saveBlogPost = (post: BlogPost) => {
  const posts = getBlogPosts(false);
  posts.push(post);
  localStorage.setItem('blogPosts', JSON.stringify(posts));
};

export const updateBlogPost = (postId: string, updates: Partial<BlogPost>) => {
  const posts = getBlogPosts(false);
  const index = posts.findIndex(p => p.id === postId);
  if (index !== -1) {
    posts[index] = { ...posts[index], ...updates };
    localStorage.setItem('blogPosts', JSON.stringify(posts));
  }
};

// Reviews
export const getProductReviews = (productId: string): Review[] => {
  const product = getProducts().find(p => p.id === productId);
  return product?.reviews || [];
};

export const addProductReview = (productId: string, review: Review) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === productId);
  if (index !== -1) {
    products[index].reviews.push(review);
    // Update product rating
    const avgRating = products[index].reviews.reduce((sum, r) => sum + r.rating, 0) / products[index].reviews.length;
    products[index].rating = Math.round(avgRating * 10) / 10;
    localStorage.setItem('products', JSON.stringify(products));
  }
};

export const getSellerReviews = (sellerId: string): SellerReview[] => {
  const reviews = localStorage.getItem('sellerReviews');
  const allReviews: SellerReview[] = reviews ? JSON.parse(reviews) : [];
  return allReviews.filter(r => r.sellerId === sellerId);
};

export const addSellerReview = (review: SellerReview) => {
  const reviews = localStorage.getItem('sellerReviews');
  const allReviews: SellerReview[] = reviews ? JSON.parse(reviews) : [];
  allReviews.push(review);
  localStorage.setItem('sellerReviews', JSON.stringify(allReviews));
  
  // Update seller rating
  const sellerReviews = allReviews.filter(r => r.sellerId === review.sellerId);
  const avgRating = sellerReviews.reduce((sum, r) => sum + r.rating, 0) / sellerReviews.length;
  updateUser(review.sellerId, { rating: Math.round(avgRating * 10) / 10, reviewCount: sellerReviews.length } as any);
};

// Initialize admin on app load
initializeAdmin();
