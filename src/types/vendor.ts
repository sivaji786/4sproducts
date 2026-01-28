export interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstNumber: string;
  category: string;
  status: "active" | "inactive" | "pending";
  rating: number;
  totalOrders: number;
  joinedDate: string;
  products: string[];
  paymentTerms: string;
  notes: string;
}
