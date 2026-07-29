export interface Experience {
  id: number;
  name: string;
  location: string;
  city: string;
  type: string;
  price: number;
  rating: number;
  reviews: number;
  capacity: string;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  tags: string[];
  available: string;
  isFeatured: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}
