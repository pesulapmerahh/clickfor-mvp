export type Testimonial = {
  name: string;
  role: string;
  business: string;
  avatar: string;
  quote: string;
};

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
};
