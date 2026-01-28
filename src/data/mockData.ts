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
  lastUpdated: "December 14, 2025",
  introduction: "Welcome to Star Trading 4S Foods Pvt Ltd. These Terms and Conditions govern your use of our website and the purchase of our products. By accessing our website or purchasing our products, you agree to be bound by these terms. Please read them carefully.",
  sections: [
    {
      id: "company-info",
      title: "1. Company Information",
      icon: "Shield",
      colorScheme: "red",
      content: [
        "Company Name: Star Trading 4S Foods Pvt Ltd",
        "Business Type: Professionally managed distribution, sales, brand promotion and channel management company",
        "Contact Email: startrading4sfoods@gmail.com",
        "Website: www.startrading4sfoods.com",
      ],
    },
    {
      id: "product-info",
      title: "2. Product Information and Quality",
      icon: "FileText",
      colorScheme: "orange",
      content: [
        "We specialize in the distribution and sales of food products including instant foods, ready mixes, spices, bakery ingredients, organic products, cereals, and FMCG staples across India and international markets.",
      ],
      subsections: [
        {
          title: "Quality Standards",
          items: [
            "All products are processed in hygienic conditions and meet ISO quality standards",
            "Product descriptions, images, and nutritional information are provided for reference and may vary slightly",
            "We use premium grade ingredients with enhanced nutritional value",
            "Products are designed for convenience and modern lifestyles",
            "Shelf life and storage instructions are clearly marked on packaging",
          ],
        },
      ],
    },
    {
      id: "orders-pricing",
      title: "3. Orders and Pricing",
      icon: "Scale",
      colorScheme: "blue",
      subsections: [
        {
          title: "Order Placement",
          items: [
            "Orders can be placed through authorized distributors, retailers, or direct channels",
            "Order confirmation will be sent via email or communication channel used",
            "We reserve the right to refuse or cancel orders in certain circumstances",
            "Bulk orders and wholesale inquiries are welcome",
          ],
        },
        {
          title: "Pricing",
          items: [
            "All prices are subject to change without prior notice",
            "Prices displayed are in Indian Rupees (₹) unless otherwise specified",
            "Applicable taxes, duties, and shipping charges will be added as per regulations",
            "Special discounts and promotional offers are subject to specific terms",
          ],
        },
      ],
    },
    {
      id: "payment-terms",
      title: "4. Payment Terms",
      icon: "UserCheck",
      colorScheme: "green",
      content: [
        "Payment methods accepted include bank transfers, digital payments, and other authorized channels",
        "Payment terms for business partners will be as per mutually agreed contracts",
        "All payments must be made in Indian Rupees unless otherwise agreed",
        "Invoice details and GST compliance will be provided for all transactions",
        "Late payment charges may apply as per agreed terms",
      ],
    },
    {
      id: "delivery-shipping",
      title: "5. Delivery and Shipping",
      icon: "FileText",
      content: [
        "We deliver across India and select international markets",
        "Delivery timelines will be communicated at the time of order confirmation",
        "Shipping charges are calculated based on location and order size",
        "Risk of loss and title pass to the buyer upon delivery",
        "Delivery delays due to force majeure or unforeseen circumstances are not our liability",
        "Customers must inspect products upon delivery and report damages immediately",
      ],
    },
    {
      id: "returns-refunds",
      title: "6. Returns and Refunds",
      icon: "FileText",
      subsections: [
        {
          title: "Return Policy",
          items: [
            "Returns are accepted only for damaged, defective, or incorrect products",
            "Claims must be raised within 48 hours of delivery with photographic evidence",
            "Products must be in original packaging with seals intact",
            "Perishable items and opened packages cannot be returned",
          ],
        },
        {
          title: "Refund Policy",
          items: [
            "Refunds will be processed after inspection and approval of returned products",
            "Refund timeline is 7-14 business days from approval",
            "Refunds will be issued through the original payment method",
            "Shipping charges are non-refundable unless the error is from our side",
          ],
        },
      ],
    },
    {
      id: "food-safety",
      title: "7. Food Safety and Compliance",
      icon: "Shield",
      content: [
        "All products comply with FSSAI (Food Safety and Standards Authority of India) regulations",
        "Products are manufactured and stored in hygienic, quality-controlled environments",
        "Allergen information is provided on product packaging where applicable",
        "Customers with specific dietary requirements should check product labels carefully",
        "We are not liable for allergic reactions due to undisclosed sensitivities",
      ],
    },
    {
      id: "intellectual-property",
      title: "8. Intellectual Property",
      icon: "FileText",
      content: [
        "All content on our website, including logos, trademarks, images, and text, is owned by Star Trading 4S Foods Pvt Ltd or licensed partners",
        "Unauthorized use, reproduction, or distribution of our content is prohibited",
        "Product names and brands we distribute belong to their respective owners",
        "We respect intellectual property rights and expect the same from our customers",
      ],
    },
    {
      id: "liability",
      title: "9. Limitation of Liability",
      icon: "AlertCircle",
      colorScheme: "yellow",
      content: [
        "Our liability is limited to the purchase price of the product",
        "We are not liable for indirect, incidental, or consequential damages",
        "Customers use products at their own risk and discretion",
        "We recommend following storage and usage instructions for optimal results",
        "Claims must be supported by proof of purchase and evidence",
      ],
    },
    {
      id: "partnerships",
      title: "10. Business Partnerships and Distribution",
      icon: "FileText",
      content: [
        "We work with retailers, wholesalers, supermarkets, and distributors across India and international markets:",
      ],
      subsections: [
        {
          title: "Partnership Terms",
          items: [
            "Partnership terms are governed by separate agreements",
            "Brand promotion and channel management services are available",
            "We support partners with marketing materials and product training",
            "Exclusive distribution rights may be granted based on performance and commitment",
            "Territory and pricing policies are defined in partnership contracts",
          ],
        },
      ],
    },
    {
      id: "privacy",
      title: "11. Privacy and Data Protection",
      icon: "Shield",
      content: [
        "We collect and use personal information only for order processing and communication",
        "Customer data is kept confidential and not shared with third parties without consent",
        "We implement security measures to protect your information",
        "Customers can request data deletion or modification by contacting us",
        "Our practices comply with applicable data protection laws",
      ],
    },
    {
      id: "dispute-resolution",
      title: "12. Dispute Resolution",
      icon: "Scale",
      content: [
        "All disputes will first be addressed through direct communication and negotiation",
        "If unresolved, disputes will be subject to arbitration as per Indian laws",
        "The jurisdiction for legal matters is the courts in our registered business location",
        "We encourage amicable resolution of all conflicts",
      ],
    },
    {
      id: "modifications",
      title: "13. Modifications to Terms",
      icon: "FileText",
      content: [
        "We reserve the right to modify these terms at any time",
        "Updated terms will be posted on our website with the revision date",
        "Continued use of our services after changes constitutes acceptance",
        "Significant changes will be communicated to registered customers",
      ],
    },
    {
      id: "governing-law",
      title: "14. Governing Law",
      icon: "Scale",
      content: [
        "These Terms and Conditions are governed by and construed in accordance with the laws of India. Any legal action or proceeding arising out of these terms shall be subject to the exclusive jurisdiction of the courts in India.",
      ],
    },
    {
      id: "contact",
      title: "15. Contact Us",
      icon: "Mail",
      highlighted: true,
      content: [
        "If you have any questions about these Terms and Conditions, please contact us:",
        "Email: startrading4sfoods@gmail.com",
        "Website: www.startrading4sfoods.com",
        "Our team is available during business hours to assist with inquiries, orders, and support.",
      ],
    },
  ],
  acceptanceStatement: "By accessing our website or purchasing our products, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.",
  closingNote: "Thank you for choosing Star Trading 4S Foods Pvt Ltd. We are committed to providing you with high-quality food products and excellent service.",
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