export type PremiumService = {
  title: string;
  description: string;
  duration: string;
  price: string;
  detail: string;
};

export type BarberProfile = {
  name: string;
  role: string;
  image: string;
  experience: string;
  specialties: string[];
  signature: string;
};

export type GalleryItem = {
  title: string;
  category: string;
  image: string;
  span?: "wide" | "tall";
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: string;
};

export type BookingFlowStep = {
  title: string;
  description: string;
};

export type Differential = {
  title: string;
  description: string;
};
