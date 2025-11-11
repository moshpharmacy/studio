export type Category = {
  id: string;
  name: string;
  slug: string;
  type: 'pharmacy' | 'supermarket';
};

export type Product = {
  id: string;
  name: string;
  price: number;
  imageId: string;
  category: string; // slug of category
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageId: string;
  quantity: number;
};

export type Prescription = {
  id: string;
  date: string;
  items: string[];
  status: 'Fulfilled' | 'Pending';
};

export type BankDetails = {
  bankName: string;
  accountName: string;
  accountNumber: string;
};

export type User = {
  uid: string;
  email: string | null;
  fullName: string | null;
  phone: string | null;
  state: string | null;
  lga: string | null;
  residentialAddress: string | null;
  shippingAddress: string | null;
  isAdmin: boolean;
};
