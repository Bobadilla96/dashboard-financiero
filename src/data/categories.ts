import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    name: 'Comida',
    type: 'expense',
    icon: 'UtensilsCrossed',
    color: '#ef4444',
    subcategories: ['Supermercado', 'Restaurantes', 'Delivery', 'Cafe']
  },
  {
    name: 'Transporte',
    type: 'expense',
    icon: 'Car',
    color: '#3b82f6',
    subcategories: ['Combustible', 'Transporte publico', 'Taxi', 'Mantenimiento']
  },
  {
    name: 'Vivienda',
    type: 'expense',
    icon: 'House',
    color: '#f59e0b',
    subcategories: ['Alquiler', 'Servicios', 'Internet', 'Mantenimiento']
  },
  {
    name: 'Entretenimiento',
    type: 'expense',
    icon: 'Gamepad2',
    color: '#14b8a6',
    subcategories: ['Streaming', 'Salidas', 'Hobbies', 'Viajes']
  },
  {
    name: 'Salud',
    type: 'expense',
    icon: 'HeartPulse',
    color: '#a855f7',
    subcategories: ['Medico', 'Farmacia', 'Gym', 'Seguro']
  },
  {
    name: 'Educacion',
    type: 'expense',
    icon: 'GraduationCap',
    color: '#f97316',
    subcategories: ['Cursos', 'Libros', 'Software']
  },
  {
    name: 'Ropa',
    type: 'expense',
    icon: 'Shirt',
    color: '#64748b',
    subcategories: ['Ropa', 'Calzado', 'Accesorios']
  },
  {
    name: 'Salario',
    type: 'income',
    icon: 'Briefcase',
    color: '#16a34a',
    subcategories: ['Sueldo', 'Aguinaldo', 'Bono']
  },
  {
    name: 'Freelance',
    type: 'income',
    icon: 'Laptop2',
    color: '#22c55e',
    subcategories: ['Desarrollo', 'Consultoria', 'Diseno']
  },
  {
    name: 'Inversiones',
    type: 'income',
    icon: 'ChartLine',
    color: '#0ea5e9',
    subcategories: ['Dividendos', 'Intereses', 'Crypto']
  },
  {
    name: 'Otros ingresos',
    type: 'income',
    icon: 'CircleDollarSign',
    color: '#06b6d4',
    subcategories: ['Venta', 'Regalo', 'Otro']
  }
];

export const EXPENSE_CATEGORIES = CATEGORIES.filter((item) => item.type === 'expense');
export const INCOME_CATEGORIES = CATEGORIES.filter((item) => item.type === 'income');
