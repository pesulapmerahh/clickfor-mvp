export type PaymentCategory = {
  id: string;
  label: string;
  icon: string;
  providers: string[];
  description: string;
};

export type PaymentMethod = {
  id: string;
  label: string;
  description: string;
};
