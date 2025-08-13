export interface Product {
  id: string;
  name: string;
  category: 'paper-plates' | 'water-glasses' | 'tiffin-plates';
  type: string;
  price: number;
  minOrder: number;
  image: string;
  description: string;
  variants?: {
    size?: string[];
    color?: string[];
  };
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerInfo: {
    name: string;
    phone: string;
    email?: string;
    address: string;
  };
  status: 'pending' | 'confirmed' | 'processing' | 'delivered';
  createdAt: Date;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
}