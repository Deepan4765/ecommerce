// ============================================
// SHOPFLOW E-COMMERCE - TYPE DEFINITIONS
// ============================================

// -------------------- Product Types --------------------

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

export interface ProductVariant {
  id: string;
  sku: string;
  name: string;
  price: number;
  salePrice?: number;
  stock: number;
  attributes: Record<string, string>;
  images: ProductImage[];
}

export interface ProductAttribute {
  name: string;
  value: string;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface SEO {
  title?: string;
  description?: string;
  keywords?: string[];
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  brandId: string;
  brand?: Brand;
  categoryIds: string[];
  categories?: Category[];
  description: string;
  shortDescription?: string;
  specs: ProductSpec[];
  attributes: ProductAttribute[];
  variants: ProductVariant[];
  images: ProductImage[];
  videoUrls?: string[];
  price: number;
  salePrice?: number;
  currency: string;
  ratingAvg: number;
  ratingCount: number;
  stock: number;
  sku: string;
  barcode?: string;
  shippingWeight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  isActive: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  seo: SEO;
  createdAt: string;
  updatedAt: string;
}

// -------------------- Category Types --------------------

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  children?: Category[];
  image?: ProductImage;
  productCount?: number;
  isActive: boolean;
}

// -------------------- Brand Types --------------------

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description?: string;
  website?: string;
  isActive: boolean;
}

// -------------------- User Types --------------------

export type UserRole = 'customer' | 'admin' | 'vendor' | 'support';

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  addressType?: 'shipping' | 'billing';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  addresses: Address[];
  wishlist: string[];
  recentlyViewed: string[];
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  currency: string;
  language: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// -------------------- Review Types --------------------

export interface ReviewImage {
  id: string;
  url: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  user?: User;
  rating: number;
  title: string;
  body: string;
  images: ReviewImage[];
  helpfulCount: number;
  verified: boolean;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface ReviewSummary {
  average: number;
  total: number;
  distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

// -------------------- Cart Types --------------------

export interface CartItem {
  productId: string;
  variantId?: string;
  product?: Product;
  variant?: ProductVariant;
  title: string;
  price: number;
  salePrice?: number;
  quantity: number;
  image: ProductImage;
  maxQuantity: number;
  sellerId?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  appliedCoupon?: Coupon;
}

export interface CartState {
  items: CartItem[];
  isLoading: boolean;
  coupon: Coupon | null;
}

// -------------------- Order Types --------------------

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
  | 'return_requested'
  | 'returned';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';

export type PaymentMethodType = 'stripe' | 'razorpay' | 'cod';

export interface OrderItem {
  productId: string;
  variantId?: string;
  title: string;
  price: number;
  salePrice?: number;
  quantity: number;
  image: ProductImage;
  sellerId?: string;
}

export interface OrderTimeline {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user?: User;
  items: OrderItem[];
  status: OrderStatus;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethodType;
  shippingAddress: Address;
  billingAddress: Address;
  trackingNumber?: string;
  trackingUrl?: string;
  timeline: OrderTimeline[];
  coupon?: Coupon;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
}

// -------------------- Coupon Types --------------------

export type CouponType = 'percent' | 'fixed';

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number;
  minSubtotal?: number;
  maxDiscount?: number;
  eligibleProductIds?: string[];
  eligibleCategoryIds?: string[];
  usageLimit?: number;
  usageCount: number;
  startsAt?: string;
  expiresAt?: string;
  isActive: boolean;
}

export interface CouponValidation {
  valid: boolean;
  message?: string;
  coupon?: Coupon;
  discount?: number;
}

// -------------------- Vendor Types --------------------

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  banner?: string;
  description?: string;
  ratingAvg: number;
  ratingCount: number;
  contactEmail: string;
  contactPhone?: string;
  address?: Address;
  policies?: {
    shipping: string;
    returns: string;
    cancellation: string;
  };
  isVerified: boolean;
  isActive: boolean;
  createdAt: string;
}

// -------------------- Payment Types --------------------

export interface PaymentIntent {
  id: string;
  provider: 'stripe' | 'razorpay';
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'succeeded' | 'failed';
  clientSecret?: string;
  orderId?: string;
  metadata?: Record<string, string>;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'netbanking' | 'wallet' | 'upi';
  provider: 'stripe' | 'razorpay';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

// -------------------- Search Types --------------------

export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand' | 'query';
  text: string;
  url?: string;
  image?: string;
}

export interface SearchFilters {
  query?: string;
  categoryId?: string;
  brandIds?: string[];
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popularity';
}

export interface SearchResult {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  facets: {
    categories: { id: string; name: string; count: number }[];
    brands: { id: string; name: string; count: number }[];
    priceRange: { min: number; max: number };
  };
}

// -------------------- API Response Types --------------------

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// -------------------- Admin Types --------------------

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueChange: number;
  ordersChange: number;
  revenueChart: { date: string; value: number }[];
  ordersChart: { date: string; value: number }[];
}

export interface ProductFormData {
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  brandId: string;
  categoryIds: string[];
  price: number;
  salePrice?: number;
  stock: number;
  sku: string;
  attributes: ProductAttribute[];
  specs: ProductSpec[];
  images: ProductImage[];
  isActive: boolean;
  isFeatured?: boolean;
  seo: SEO;
}

// -------------------- Wishlist Types --------------------

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

// -------------------- Notification Types --------------------

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

// -------------------- Checkout Types --------------------

export interface ShippingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
  isDefault?: boolean;
}

export interface CheckoutState {
  step: 'address' | 'shipping' | 'payment' | 'review';
  shippingAddress: Address | null;
  billingAddress: Address | null;
  useSameAddress: boolean;
  selectedShipping: ShippingOption | null;
  paymentMethod: PaymentMethodType | null;
  isProcessing: boolean;
}

