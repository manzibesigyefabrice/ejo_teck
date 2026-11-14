export type ProductStatus = 'In Development' | 'Available' | 'Coming Soon';

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  status: ProductStatus;
  accentColor: string;
  bgGradient: string;
  icon: IconType;
}

export const products: Product[] = [
  {
    id: 'booking-flow',
    name: 'EJO BookingFlow',
    category: 'Hotel & Tourism Management',
    description:
      'A digital booking solution designed to help hotels, lodges, and tourism businesses manage booking requests and customer information.',
    features: [
      'Online booking requests',
      'Room management',
      'Reservation calendar',
      'Customer records',
      'Booking dashboard',
      'Booking status tracking',
    ],
    status: 'In Development',
    accentColor: '#087BFF',
    bgGradient: 'from-blue-600/20 to-cyan-500/10',
    icon: FaHotel,
  },
  {
    id: 'menu-flow',
    name: 'EJO MenuFlow',
    category: 'Restaurant Management',
    description:
      'A smart restaurant solution that helps restaurants manage digital menus, customer orders, and reservations.',
    features: [
      'QR digital menu',
      'Online order requests',
      'Table reservations',
      'Order management',
      'Restaurant dashboard',
      'Sales overview',
    ],
    status: 'In Development',
    accentColor: '#12C8E8',
    bgGradient: 'from-cyan-600/20 to-teal-500/10',
    icon: FaUtensils,
  },
  {
    id: 'shop-track',
    name: 'EJO ShopTrack',
    category: 'Retail & Inventory',
    description:
      'A retail management solution designed to simplify stock tracking, product management, and sales monitoring.',
    features: [
      'Product management',
      'Inventory tracking',
      'Sales records',
      'Low-stock notifications',
      'Customer records',
      'Business reports',
    ],
    status: 'In Development',
    accentColor: '#6366F1',
    bgGradient: 'from-indigo-600/20 to-purple-500/10',
    icon: FaShoppingCart,
  },
  {
    id: 'biz-desk',
    name: 'EJO BizDesk',
    category: 'Business Management',
    description:
      'A business management platform designed to organize customer records, sales activities, tasks, and business information.',
    features: [
      'Customer management',
      'Sales tracking',
      'Invoices & quotations',
      'Task management',
      'Business reports',
      'Dashboard analytics',
    ],
    status: 'In Development',
    accentColor: '#10B981',
    bgGradient: 'from-emerald-600/20 to-green-500/10',
    icon: FaBriefcase,
  },
];
import type { IconType } from 'react-icons';
import { FaHotel, FaUtensils, FaShoppingCart, FaBriefcase } from 'react-icons/fa';

