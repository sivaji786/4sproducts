// Mock data for realistic admin portal displays

import { Vendor } from "../types/vendor";
import { TermsAndConditions } from "../types/terms";
import { User } from "../types/user";

export const mockStats = {
  totalRevenue: "₹45,280",
  totalOrders: 156,
  totalCustomers: 89,
  revenueChange: "+12% from last month",
  ordersChange: "+8% from last month",
  customersChange: "+5 new customers",
};

export const mockRecentActivity = [
  {
    id: 1,
    action: "New order placed",
    product: "Sambar Premix",
    customer: "Rajesh Kumar",
    time: "2 hours ago",
    status: "processing",
  },
  {
    id: 2,
    action: "Product updated",
    product: "Rasam Premix",
    customer: null,
    time: "5 hours ago",
    status: "completed",
  },
  {
    id: 3,
    action: "New customer registered",
    product: null,
    customer: "Priya Sharma",
    time: "1 day ago",
    status: "completed",
  },
  {
    id: 4,
    action: "Order delivered",
    product: "Poha Premix",
    customer: "Amit Patel",
    time: "2 days ago",
    status: "delivered",
  },
  {
    id: 5,
    action: "New order placed",
    product: "Upma Premix",
    customer: "Lakshmi Reddy",
    time: "3 days ago",
    status: "delivered",
  },
];

export const mockRecentOrders = [
  {
    id: "ORD-001",
    customer: "Rajesh Kumar",
    product: "Sambar Premix",
    quantity: 2,
    amount: "₹398",
    status: "processing",
    date: "2025-12-14",
  },
  {
    id: "ORD-002",
    customer: "Priya Sharma",
    product: "Rasam Premix",
    quantity: 1,
    amount: "₹185",
    status: "shipped",
    date: "2025-12-13",
  },
  {
    id: "ORD-003",
    customer: "Amit Patel",
    product: "Poha Premix",
    quantity: 3,
    amount: "₹567",
    status: "delivered",
    date: "2025-12-12",
  },
  {
    id: "ORD-004",
    customer: "Lakshmi Reddy",
    product: "Upma Premix",
    quantity: 1,
    amount: "₹179",
    status: "delivered",
    date: "2025-12-10",
  },
];

export const mockCategories = [
  "South Indian",
  "North Indian",
  "Continental",
  "Breakfast",
  "Snacks",
];

export const mockVendors: Vendor[] = [
  {
    id: "VEN-001",
    name: "Spice Masters India Pvt. Ltd.",
    contactPerson: "Rajesh Kumar",
    email: "rajesh@spicemasters.com",
    phone: "+91 98765 43210",
    address: "Plot 45, Industrial Area Phase-2",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600032",
    gstNumber: "33AAAAA0000A1Z5",
    category: "Spices & Seasonings",
    status: "active",
    rating: 4.8,
    totalOrders: 156,
    joinedDate: "2023-01-15",
    products: ["Sambar Masala", "Rasam Powder", "Curry Powder", "Garam Masala"],
    paymentTerms: "Net 30 days",
    notes: "Reliable supplier with consistent quality. Offers bulk discounts.",
  },
  {
    id: "VEN-002",
    name: "Golden Grains Suppliers",
    contactPerson: "Priya Sharma",
    email: "priya@goldengrains.com",
    phone: "+91 87654 32109",
    address: "23/4 Market Road, Grain Market",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560001",
    gstNumber: "29BBBBB1111B2Z6",
    category: "Grains & Cereals",
    status: "active",
    rating: 4.6,
    totalOrders: 132,
    joinedDate: "2023-03-22",
    products: ["Rice Flour", "Wheat Semolina", "Poha", "Upma Mix"],
    paymentTerms: "Net 15 days",
    notes: "Good quality grains. Occasional delivery delays during monsoon.",
  },
  {
    id: "VEN-003",
    name: "Fresh Dairy Enterprises",
    contactPerson: "Amit Patel",
    email: "amit@freshdairy.com",
    phone: "+91 76543 21098",
    address: "Dairy Complex, NH-48",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    gstNumber: "27CCCCC2222C3Z7",
    category: "Dairy Products",
    status: "active",
    rating: 4.9,
    totalOrders: 203,
    joinedDate: "2022-11-10",
    products: ["Milk Powder", "Ghee", "Butter", "Cream"],
    paymentTerms: "Net 7 days",
    notes: "Premium quality dairy products. Very responsive to quality concerns.",
  },
  {
    id: "VEN-004",
    name: "Organic Pulses Co.",
    contactPerson: "Lakshmi Reddy",
    email: "lakshmi@organicpulses.com",
    phone: "+91 65432 10987",
    address: "Village Rd, Agricultural Zone",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500001",
    gstNumber: "36DDDDD3333D4Z8",
    category: "Pulses & Lentils",
    status: "active",
    rating: 4.7,
    totalOrders: 98,
    joinedDate: "2023-05-18",
    products: ["Toor Dal", "Moong Dal", "Urad Dal", "Chana Dal"],
    paymentTerms: "Net 30 days",
    notes: "Certified organic supplier. Pricing slightly higher but excellent quality.",
  },
  {
    id: "VEN-005",
    name: "NutriPack Packaging Solutions",
    contactPerson: "Suresh Iyer",
    email: "suresh@nutripack.com",
    phone: "+91 54321 09876",
    address: "Industrial Estate, Zone-C",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    gstNumber: "27EEEEE4444E5Z9",
    category: "Packaging Materials",
    status: "active",
    rating: 4.5,
    totalOrders: 87,
    joinedDate: "2023-07-01",
    products: ["Food Grade Pouches", "Carton Boxes", "Labels", "Sealing Materials"],
    paymentTerms: "Net 45 days",
    notes: "Custom packaging solutions available. Good for bulk orders.",
  },
  {
    id: "VEN-006",
    name: "Herbal Essence Trading",
    contactPerson: "Meera Nair",
    email: "meera@herbalessence.com",
    phone: "+91 43210 98765",
    address: "45 Spice Market Lane",
    city: "Kochi",
    state: "Kerala",
    pincode: "682001",
    gstNumber: "32FFFFF5555F6Z0",
    category: "Herbs & Natural Extracts",
    status: "pending",
    rating: 4.3,
    totalOrders: 12,
    joinedDate: "2024-11-20",
    products: ["Curry Leaves Powder", "Turmeric Extract", "Ginger Powder"],
    paymentTerms: "Advance Payment",
    notes: "New vendor under evaluation. First few orders look promising.",
  },
  {
    id: "VEN-007",
    name: "Quality Oil Mills",
    contactPerson: "Arun Kapoor",
    email: "arun@qualityoils.com",
    phone: "+91 32109 87654",
    address: "Oil Mill Complex, MIDC Area",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440001",
    gstNumber: "27GGGGG6666G7Z1",
    category: "Edible Oils",
    status: "inactive",
    rating: 3.8,
    totalOrders: 45,
    joinedDate: "2023-02-14",
    products: ["Sunflower Oil", "Groundnut Oil", "Sesame Oil"],
    paymentTerms: "Net 15 days",
    notes: "Currently inactive due to quality issues. Under review.",
  },
  {
    id: "VEN-008",
    name: "Sweet Valley Sugar Co.",
    contactPerson: "Divya Menon",
    email: "divya@sweetvalley.com",
    phone: "+91 21098 76543",
    address: "Sugar Complex, Industrial Park",
    city: "Coimbatore",
    state: "Tamil Nadu",
    pincode: "641001",
    gstNumber: "33HHHHH7777H8Z2",
    category: "Sweeteners",
    status: "active",
    rating: 4.6,
    totalOrders: 121,
    joinedDate: "2022-12-05",
    products: ["Sugar", "Jaggery Powder", "Palm Sugar", "Stevia"],
    paymentTerms: "Net 30 days",
    notes: "Good variety of sweeteners. Competitive pricing.",
  },
];

export const mockVendorCategories = [
  "Spices & Seasonings",
  "Grains & Cereals",
  "Dairy Products",
  "Pulses & Lentils",
  "Packaging Materials",
  "Herbs & Natural Extracts",
  "Edible Oils",
  "Sweeteners",
  "Vegetables",
  "Dry Fruits & Nuts",
];

export const getStatusColor = (status: string) => {
  switch (status) {
    case "processing":
      return "bg-yellow-100 text-yellow-800";
    case "shipped":
      return "bg-blue-100 text-blue-800";
    case "delivered":
      return "bg-green-100 text-green-800";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getVendorStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800";
    case "inactive":
      return "bg-red-100 text-red-800";
    case "pending":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const mockTermsAndConditions: TermsAndConditions = {
  lastUpdated: "January 31, 2026",
  introduction: "These terms and conditions (“Terms”) constitute an agreement between Star Trading 4s Foods Pvt. Ltd. (“Company,” “we,” “us,” or “our”), the owner and operator of the website www.startrading4sfoods.com and you, a user of the website. These Terms govern your use of the website. By continuing to use the website, you agree to read, understand, and accept these Terms. If you find any of these Terms disagreeable, you must not operate this website.",
  sections: [
    {
      id: "eligibility",
      title: "1. Eligibility Criteria",
      icon: "UserCheck",
      content: [
        "This website and our business is not directed at children.",
        "Users operating this website may be treated as they are of legal age eligible to use this website and they must be over the age of 18 years."
      ],
    },
    {
      id: "registration",
      title: "2. Registration and Security",
      icon: "Lock",
      content: [
        "User registration and login is must before placing an order on the website.",
        "You are accountable for maintaining the security of the password you create during registration and for all activities conducted under your account.",
        "If your account or password is used unauthorizedly without your consent the company is not responsible for any loss or damage."
      ],
    },
    {
      id: "nature-of-business",
      title: "3. Nature of Business",
      icon: "Briefcase",
      content: [
        "The Company is engaged in trading, marketing and distribution of food products manufactured by third parties or contract manufacturers under applicable FSSAI licences.",
        "The Company does not manufacture food products unless expressly stated."
      ],
    },
    {
      id: "product-info",
      title: "4. Product Information",
      icon: "FileText",
      content: [
        "Product descriptions, ingrédients, nutritional values and shelf life are provided as per information received from manufacturers and FSSAI compliant labels.",
        "Images and illustrations are indicative and actual products may vary due to batch, packaging or regulatory updates."
      ],
    },
    {
      id: "orders-acceptance",
      title: "5. Orders and Acceptance",
      icon: "CheckSquare",
      content: [
        "Orders can be placed through our website. Minimum Order is Rs.300/- and no limit for maximum place of order.",
        "Order confirmation will be sent via email or communication channel used.",
        "We reserve the right to refuse or cancel orders in certain circumstances.",
        "Bulk orders and wholesale inquiries are welcome.",
        "All orders are subject to acceptance by the Company.",
        "The Company reserves the right to reject or cancel orders without assigning reasons.",
        "Orders once confirmed shall not be cancelled except with written consent."
      ],
    },
    {
      id: "pricing-payment",
      title: "6. Pricing and Terms of Payment",
      icon: "CreditCard",
      content: [
        "The prices displayed on the website are in Indian Rupees inclusive of GST.",
        "Payment for orders must be made based on the website's specification of prices.",
        "The payment is unconditional and irreversible. After confirmation of the payment the order will be placed for shipping.",
        "Shipping and delivery charges are not included in the listed prices. After placing an order, based on the location, the delivery/ shipping charges, if any, shall be shown at checkout.",
        "The company reserves the right to correct the wrong product description or prices before shipping the product order.",
        "Price changes, if any, will be posted on the website. If prices change after you place an order, you are not required to pay the new price."
      ],
    },
    {
      id: "online-sales",
      title: "7. Online Sales & Delivery Clause",
      icon: "Truck",
      content: [
        "Products are sold by Star Trading 4s Foods Pvt. Ltd, a food products trading company duly registered under applicable laws and holding valid FSSAI licence.",
        "All products are dispatched in sealed condition as per food safety norms.",
        "Risk in the goods passes upon handover to the delivery partner/ Customer."
      ],
    },
    {
      id: "returns",
      title: "8. Limitation of Returns (Food Products)",
      icon: "RotateCcw",
      content: [
        "In accordance with food safety and consumer protection laws, food products are non-returnable once delivered except in cases of wrong supply, damaged packing or expired goods.",
        "Taste, smell or personal preference is not a valid return for packaged food."
      ],
    },
    {
      id: "prohibited-uses",
      title: "9. Rules for Prohibited uses",
      icon: "AlertCircle",
      content: [
        "You are prohibited from using the website or its content to:",
        "a) modify, copy, distribute, transmit, display, perform, reproduce, publish, license, create derivative works from, sell, lease, translate, disassemble, or otherwise exploit the website or any portion thereof",
        "b) to upload or publish any content that violates the legal rights of others",
        "c) to harass, abuse, insult, harm, defame",
        "d) to upload or distribute viruses, bugs, trap doors, dangerous code, or other similar software or programs that may impair the operation of the website or another person’s computer",
        "e) to make defamatory, disparaging, inappropriate, or indecent comments",
        "f) to access information or materials on this site through unauthorized means"
      ],
    },
    {
      id: "termination",
      title: "10. Termination",
      icon: "XCircle",
      content: [
        "We reserve the right to suspend or terminate user access to the website if the user violates any of these Terms.",
        "User can terminate this agreement at any time by discontinuing use of the website.",
        "User must settle any outstanding payments to Company before termination."
      ],
    },
    {
      id: "modification",
      title: "11. Modification of Terms and Conditions",
      icon: "Edit3",
      content: [
        "We amend these Terms without notifying users. The updated terms and conditions become effective when posted on the website.",
        "If you find the revised terms and conditions unacceptable, you must stop using the service.",
        "Continuing to use the website show your acceptance of the updated terms and conditions."
      ],
    },
    {
      id: "indemnification",
      title: "12. Indemnification",
      icon: "ShieldAlert",
      content: [
        "You agree to indemnify, defend, and hold Star Trading 4s Foods Pvt Ltd, its subsidiaries, affiliates, officers, and employees harmless from and against any and all losses, costs, expenses (including reasonable attorney fees) arising from your use of the services, violation of these terms and conditions, violation of third-party rights, or violation of applicable laws, rules, or regulations.",
        "This indemnification obligation survives the termination of these terms and your use of the service."
      ],
    },
    {
      id: "infringement",
      title: "13. Infringement Policy",
      icon: "Shield",
      content: [
        "All trademarks, text, images, software, program names, service names, trade names, user interfaces, source code, icons, photographs, and other content displayed on the website are the exclusive property of Star Trading 4s Foods Pvt. Ltd.",
        "Users of the website agree not to duplicate, sell, transfer, create derivative works, or distribute content without permission."
      ],
    }
  ],
  acceptanceStatement: "By using this website, you acknowledge that you have read, understood, and agreed to this Disclaimer.",
  closingNote: "These Terms and Conditions constitute the entire agreement between Star Trading 4s Foods Pvt.Ltd and user (you) and govern your use of the website.",
};

// Mock customer users for login/registration
export const mockCustomers: User[] = [
  {
    id: "CUST-001",
    email: "arjun.mehta@gmail.com",
    password: "password123", // In production, this would be hashed
    firstName: "Arjun",
    lastName: "Mehta",
    phone: "+91 98765 12345",
    address: {
      street: "123 MG Road, Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560034",
      country: "India",
    },
    createdAt: "2024-01-15",
    isActive: true,
  },
  {
    id: "CUST-002",
    email: "sneha.patel@yahoo.com",
    password: "sneha2024",
    firstName: "Sneha",
    lastName: "Patel",
    phone: "+91 87654 23456",
    address: {
      street: "45 Park Street, Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400058",
      country: "India",
    },
    createdAt: "2024-02-20",
    isActive: true,
  },
  {
    id: "CUST-003",
    email: "vikram.singh@outlook.com",
    password: "vikram456",
    firstName: "Vikram",
    lastName: "Singh",
    phone: "+91 76543 34567",
    address: {
      street: "78 Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      country: "India",
    },
    createdAt: "2024-03-10",
    isActive: true,
  },
  {
    id: "CUST-004",
    email: "kavya.reddy@gmail.com",
    password: "kavya789",
    firstName: "Kavya",
    lastName: "Reddy",
    phone: "+91 65432 45678",
    address: {
      street: "22 Banjara Hills Road No. 12",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500034",
      country: "India",
    },
    createdAt: "2024-04-05",
    isActive: true,
  },
  {
    id: "CUST-005",
    email: "rohit.sharma@hotmail.com",
    password: "rohit2024",
    firstName: "Rohit",
    lastName: "Sharma",
    phone: "+91 54321 56789",
    address: {
      street: "56 Anna Salai, T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600017",
      country: "India",
    },
    createdAt: "2024-05-12",
    isActive: true,
  },
  {
    id: "CUST-006",
    email: "demo@customer.com",
    password: "demo123",
    firstName: "Demo",
    lastName: "Customer",
    phone: "+91 99999 88888",
    address: {
      street: "Demo Address Lane",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India",
    },
    createdAt: "2024-06-01",
    isActive: true,
  },
];