
export interface DashboardStatItem {
  title: string;
  amount?: number;
  value?: string;
  change: string;
  description: string;
  type: string;
}

export const stats: DashboardStatItem[] = [
  {
    title: "Total Revenue",
    amount: 48294,
    change: "+12.8%",
    description: "vs last month",
    type: "revenue",
  },
  {
    title: "Total Customers",
    value: "2,845",
    change: "+8.2%",
    description: "vs last month",
    type: "customers",
  },
  {
    title: "Total Orders",
    value: "1,249",
    change: "+15.3%",
    description: "vs last month",
    type: "orders",
  },
  {
    title: "Conversion Rate",
    value: "3.64%",
    change: "+2.4%",
    description: "vs last month",
    type: "conversion",
  },
];

export const revenueDataByYear: Record<
  "2026" | "2025",
  { month: string; revenue: number; expenses: number }[]
> = {
  "2026": [
    { month: "Jan", revenue: 12000, expenses: 8000 },
    { month: "Feb", revenue: 15000, expenses: 9000 },
    { month: "Mar", revenue: 18000, expenses: 11000 },
    { month: "Apr", revenue: 14000, expenses: 8500 },
    { month: "May", revenue: 22000, expenses: 13000 },
    { month: "Jun", revenue: 26000, expenses: 15000 },
    { month: "Jul", revenue: 24000, expenses: 14000 },
    { month: "Aug", revenue: 30000, expenses: 17000 },
    { month: "Sep", revenue: 28000, expenses: 16000 },
    { month: "Oct", revenue: 35000, expenses: 19000 },
    { month: "Nov", revenue: 32000, expenses: 18000 },
    { month: "Dec", revenue: 42000, expenses: 22000 },
  ],
  "2025": [
    { month: "Jan", revenue: 9500, expenses: 6400 },
    { month: "Feb", revenue: 11200, expenses: 7200 },
    { month: "Mar", revenue: 13800, expenses: 8100 },
    { month: "Apr", revenue: 12400, expenses: 7600 },
    { month: "May", revenue: 16900, expenses: 9800 },
    { month: "Jun", revenue: 19500, expenses: 11200 },
    { month: "Jul", revenue: 18800, expenses: 10900 },
    { month: "Aug", revenue: 23400, expenses: 13100 },
    { month: "Sep", revenue: 21700, expenses: 12500 },
    { month: "Oct", revenue: 27100, expenses: 14900 },
    { month: "Nov", revenue: 25600, expenses: 14200 },
    { month: "Dec", revenue: 33500, expenses: 17800 },
  ],
};

export const revenueData = revenueDataByYear["2026"];

export interface TransactionItem {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  paymentMethod: string;
}

export const transactions: TransactionItem[] = [
  {
    id: "TRX-1001",
    customer: "Olivia Rhye",
    email: "olivia@example.com",
    amount: 420,
    status: "Completed",
    date: "Dec 09, 2026",
    paymentMethod: "Visa •••• 4242",
  },
  {
    id: "TRX-1002",
    customer: "Phoenix Baker",
    email: "phoenix@example.com",
    amount: 250,
    status: "Pending",
    date: "Dec 08, 2026",
    paymentMethod: "UPI / Bank Transfer",
  },
  {
    id: "TRX-1003",
    customer: "Lana Steiner",
    email: "lana@example.com",
    amount: 890,
    status: "Completed",
    date: "Dec 08, 2026",
    paymentMethod: "Mastercard •••• 8819",
  },
  {
    id: "TRX-1004",
    customer: "Demi Wilkinson",
    email: "demi@example.com",
    amount: 120,
    status: "Failed",
    date: "Dec 07, 2026",
    paymentMethod: "Visa •••• 1008",
  },
  {
    id: "TRX-1005",
    customer: "Candice Wu",
    email: "candice@example.com",
    amount: 560,
    status: "Completed",
    date: "Dec 06, 2026",
    paymentMethod: "Stripe Corporate",
  },
];
