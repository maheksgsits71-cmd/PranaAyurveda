export type UserRole = 'buyer' | 'seller' | 'admin';

export type SellerStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface Seller extends User {
  role: 'seller';
  businessName: string;
  businessDetails: string;
  contactInfo: string;
  certificationDocs: string;
  status: SellerStatus;
  rating: number;
  reviewCount: number;
}

export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  ingredients: string[];
  usage: string;
  source: string;
  traditions: string;
  imageUrl: string;
  price: number;
  condition: string[];
  symptoms: string[];
  verified: boolean;
  rating: number;
  reviews: Review[];
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SellerReview {
  id: string;
  userId: string;
  userName: string;
  sellerId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  author: string;
  createdAt: string;
  published: boolean;
}

export interface Address {
  id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}
