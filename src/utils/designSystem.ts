// India Post Intelligent Platform (IP²) Enhanced Design System

// Color Palette - Extended with accessibility improvements
export const colors = {
  // Primary India Post Red
  primary: {
    DEFAULT: '#C21807',
    light: '#E52A16',
    dark: '#A11505',
    text: '#FFFFFF',
  },
  
  // Secondary Navy Blue
  secondary: {
    DEFAULT: '#0B1B34',
    light: '#1A2F52',
    dark: '#050D1A',
    text: '#FFFFFF',
  },
  
  // Accent Golden Yellow
  accent: {
    DEFAULT: '#F5C518',
    light: '#FFD84D',
    dark: '#D4A815',
    text: '#0B1B34',
  },
  
  // Backgrounds
  background: {
    primary: '#FFFFFF',
    secondary: '#F4F6FA',
    tertiary: '#F5F7FA',
    dark: '#0B1B34',
  },
  
  // Text
  text: {
    primary: '#1A1A1A',
    secondary: '#5C5F62',
    tertiary: '#8B8E91',
    disabled: '#A0A3A6',
    light: '#FFFFFF',
    inverse: '#FFFFFF',
  },
  
  // Status Colors - WCAG AA Compliant
  status: {
    success: {
      bg: '#E8F5E9',
      text: '#2E7D32',
      border: '#81C784',
      DEFAULT: '#2E7D32',
    },
    warning: {
      bg: '#FFF3E0',
      text: '#F57C00',
      border: '#FFB74D',
      DEFAULT: '#F57C00',
    },
    error: {
      bg: '#FFEBEE',
      text: '#D32F2F',
      border: '#E57373',
      DEFAULT: '#D32F2F',
    },
    info: {
      bg: '#E3F2FD',
      text: '#1976D2',
      border: '#64B5F6',
      DEFAULT: '#1976D2',
    },
  },
  
  // Department-Specific Colors
  departments: {
    mail: '#C21807',
    banking: '#1976D2',
    services: '#2E7D32',
    logistics: '#F57C00',
    customer: '#7B1FA2',
    fraud: '#D32F2F',
  },
  
  // Chart Colors (Accessible)
  charts: {
    primary: ['#C21807', '#E52A16', '#FF4D3D', '#FF7666', '#FF9F8F'],
    secondary: ['#0B1B34', '#1A2F52', '#2A4370', '#3A578E', '#4A6BAC'],
    accent: ['#F5C518', '#FFD84D', '#FFEB82', '#FFF4B7', '#FFFDEC'],
    multi: ['#C21807', '#1976D2', '#2E7D32', '#F57C00', '#7B1FA2', '#D32F2F'],
  },
  
  // Border Colors
  border: {
    light: '#E0E3E6',
    DEFAULT: '#D1D4D7',
    dark: '#A0A3A6',
  },
};

// Neumorphic Shadow System
export const shadows = {
  // Card Shadows
  neuro: {
    sm: '4px 4px 8px rgba(11, 27, 52, 0.1), -4px -4px 8px rgba(255, 255, 255, 0.9)',
    md: '8px 8px 16px rgba(11, 27, 52, 0.12), -8px -8px 16px rgba(255, 255, 255, 0.95)',
    lg: '12px 12px 24px rgba(11, 27, 52, 0.15), -12px -12px 24px rgba(255, 255, 255, 1)',
    xl: '16px 16px 32px rgba(11, 27, 52, 0.18), -16px -16px 32px rgba(255, 255, 255, 1)',
  },
  
  // Pressed/Inset Shadows
  pressed: 'inset 4px 4px 8px rgba(11, 27, 52, 0.1), inset -4px -4px 8px rgba(255, 255, 255, 0.9)',
  
  // Standard Shadows
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '96px',
};

export const borderRadius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  full: '9999px',
};

export const typography = {
  h1: 'text-[32px] leading-[40px] font-bold',
  h2: 'text-[24px] leading-[32px] font-semibold',
  h3: 'text-[20px] leading-[28px] font-medium',
  h4: 'text-[18px] leading-[26px] font-medium',
  body: 'text-[16px] leading-[24px] font-normal',
  small: 'text-[14px] leading-[20px] font-normal',
  tiny: 'text-[12px] leading-[16px] font-normal',
};

// Animation Utilities
export const animations = {
  transition: {
    fast: 'transition-all duration-150 ease-in-out',
    DEFAULT: 'transition-all duration-300 ease-in-out',
    slow: 'transition-all duration-500 ease-in-out',
  },
  
  hover: {
    lift: 'hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-200',
    scale: 'hover:scale-105 transition-transform duration-200',
    glow: 'hover:shadow-xl transition-shadow duration-300',
  },
  
  press: 'active:scale-95 transition-transform duration-100',
};

// Accessibility - Focus Ring
export const focusRing = 'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2';

// Touch Target Minimum (44x44px)
export const touchTarget = 'min-h-[44px] min-w-[44px]';

// Breakpoints (for reference)
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Helper Functions
export const getStatusColor = (status: string) => {
  const statusMap: Record<string, string> = {
    active: colors.status.success.DEFAULT,
    pending: colors.status.warning.DEFAULT,
    error: colors.status.error.DEFAULT,
    info: colors.status.info.DEFAULT,
  };
  return statusMap[status.toLowerCase()] || colors.text.secondary;
};

export const getDepartmentColor = (department: string) => {
  const deptMap: Record<string, string> = {
    mail: colors.departments.mail,
    banking: colors.departments.banking,
    services: colors.departments.services,
    logistics: colors.departments.logistics,
    customer: colors.departments.customer,
    fraud: colors.departments.fraud,
  };
  return deptMap[department.toLowerCase()] || colors.primary.DEFAULT;
};
