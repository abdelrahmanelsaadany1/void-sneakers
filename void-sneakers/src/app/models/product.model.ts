export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  description: string;
  longDescription: string;
  colors: ProductColor[];
  sizes: number[];
  category: string;
  featured: boolean;
  year: string;
  material: string;
  sole: string;
}

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
  color: ProductColor;
}
