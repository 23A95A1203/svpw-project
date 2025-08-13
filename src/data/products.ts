import { Product } from '../types';

export const products: Product[] = [
  // Paper Plates - Individual pieces
  {
    id: 'pp-001',
    name: 'Green Eco-Friendly Buffet Plates',
    category: 'paper-plates',
    type: 'Green Plates (Per Piece)',
    price: 1.70,
    minOrder: 1,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/e_background_removal/f_png/v1755104459/hhou0qqan0nr6ey5sac2.webp',
    description: 'Premium eco-friendly green buffet plates made from recycled materials',
    variants: {
      size: ['Small (6 inch)', 'Medium (8 inch)', 'Large (10 inch)']
    }
  },
  {
    id: 'pp-002',
    name: 'Multi-Color Designer Plates',
    category: 'paper-plates',
    type: 'Multi Color (Per Piece)',
    price: 2.00,
    minOrder: 1,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755103548/e4lwfaiuqdfxslqqniio.png',
    description: 'Vibrant multi-colored designer plates perfect for parties and events',
    variants: {
      size: ['Medium (8 inch)', 'Large (10 inch)'],
      color: ['Rainbow Mix', 'Pastel Mix', 'Bright Mix']
    }
  },
  {
    id: 'pp-003',
    name: 'Betel Leaf Pattern Plates',
    category: 'paper-plates',
    type: 'Betel Leaf (Per Piece)',
    price: 3.00,
    minOrder: 10,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755103511/e2mphc1vwfa5vbdkecox.webp',
    description: 'Traditional betel leaf pattern plates with authentic design',
    variants: {
      size: ['Small (6 inch)', 'Medium (8 inch)', 'Large (10 inch)']
    }
  },
  {
    id: 'pp-004',
    name: 'Plain White Buffet Plates',
    category: 'paper-plates',
    type: 'Plain (Per Piece)',
    price: 2.00,
    minOrder: 10,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755103671/kk7qztz07kayb3yeqehl.jpg',
    description: 'Classic plain white plates suitable for all occasions',
    variants: {
      size: ['Small (6 inch)', 'Medium (8 inch)', 'Large (10 inch)']
    }
  },

  // Water Glasses
  {
    id: 'wg-001',
    name: 'Water Glasses Small Bundle',
    category: 'water-glasses',
    type: 'Small Bundle',
    price: 25,
    minOrder: 10,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755103519/kb9vgxn4oty6byrphadr.webp',
    description: 'Pack of 50 pieces water glasses',
    variants: {
      size: ['Small Bundle (50 pcs)']
    }
  },

  // Tiffin Plates
  {
    id: 'tp-001',
    name: 'Traditional Tiffin Plates Bundle',
    category: 'tiffin-plates',
    type: 'Traditional Bundle',
    price: 50,
    minOrder: 10,
    image: 'https://res.cloudinary.com/dqmfyxz4b/image/upload/v1755103518/ynwpxlpxseorskvdq1th.jpg',
    description: 'Pack of 25 pieces authentic tiffin plates with multiple compartments',
    variants: {
      size: ['3 Compartment (25 pcs)', '4 Compartment (25 pcs)', '5 Compartment (25 pcs)']
    }
  }
];

