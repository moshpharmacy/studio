import type { Product, Category, Prescription, BankDetails } from "@/lib/types";

export const categories: Category[] = [
  { id: '1', name: 'Pain Relief', slug: 'pain-relief', type: 'pharmacy' },
  { id: '2', name: 'Cold & Flu', slug: 'cold-flu', type: 'pharmacy' },
  { id: '3', name: 'Vitamins & Supplements', slug: 'vitamins-supplements', type: 'pharmacy' },
  { id: '4', name: 'First Aid', slug: 'first-aid', type: 'pharmacy' },
  { id: '5', name: 'Grains & Pasta', slug: 'grains-pasta', type: 'supermarket' },
  { id: '6', name: 'Dairy & Breakfast', slug: 'dairy-breakfast', type: 'supermarket' },
  { id: '7', name: 'Pantry', slug: 'pantry', type: 'supermarket' },
  { id: '8', name: 'Baby Care', slug: 'baby-care', type: 'supermarket' },
];

export const products: Product[] = [
  { id: '1', name: 'Paracetamol 500mg', price: 500, imageId: 'paracetamol', category: 'pain-relief' },
  { id: '2', name: 'Cough Syrup', price: 1200, imageId: 'cough-syrup', category: 'cold-flu' },
  { id: '3', name: 'Vitamin C 1000mg', price: 2500, imageId: 'vitamin-c', category: 'vitamins-supplements' },
  { id: '4', name: 'Adhesive Bandages', price: 350, imageId: 'band-aids', category: 'first-aid' },
  { id: '5', name: 'Corn Flakes Cereal', price: 3000, imageId: 'cereal', category: 'dairy-breakfast' },
  { id: '6', name: 'Full Cream Milk', price: 1500, imageId: 'milk', category: 'dairy-breakfast' },
  { id: '7', name: 'Sliced Bread', price: 800, imageId: 'bread', category: 'dairy-breakfast' },
  { id: '8', name: 'Long Grain Rice 5kg', price: 8500, imageId: 'rice', category: 'grains-pasta' },
  { id: '9', name: 'Spaghetti', price: 950, imageId: 'spaghetti', category: 'grains-pasta' },
  { id: '10', name: 'Extra Virgin Olive Oil', price: 4500, imageId: 'olive-oil', category: 'pantry' },
  { id: '11', name: 'Moisturizing Body Lotion', price: 3200, imageId: 'lotion', category: 'pantry' },
  { id: '12', name: 'Baby Diapers (Size 3)', price: 5500, imageId: 'diapers', category: 'baby-care' },
];

export const prescriptions: Prescription[] = [
    { id: '1', date: '2023-10-15', items: ['Amoxicillin 500mg', 'Ibuprofen 200mg'], status: 'Fulfilled' },
    { id: '2', date: '2023-11-20', items: ['Lisinopril 10mg'], status: 'Fulfilled' },
    { id: '3', date: '2024-01-05', items: ['Metformin 500mg', 'Atorvastatin 20mg'], status: 'Pending' },
];

export let bankDetails: BankDetails = {
    bankName: 'Providus Bank',
    accountName: 'Mosh Market Enterprises',
    accountNumber: '1234567890',
};
