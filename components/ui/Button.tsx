import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
// Fix: Add a size type to support different button sizes.
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  // Fix: Add optional size prop to the button props.
  size?: ButtonSize;
}

const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', size = 'md', ...props }) => {
  // Fix: Removed padding from base classes to be handled by size.
  const baseClasses = "rounded-lg font-semibold transition-all duration-150 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";

  const variantClasses: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white hover:bg-opacity-90 focus:ring-primary",
    secondary: "bg-secondary text-white hover:bg-opacity-90 focus:ring-secondary",
    danger: "bg-danger text-white hover:bg-opacity-90 focus:ring-danger",
    ghost: "bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:ring-secondary",
  };

  // Fix: Added size classes to control padding and font size.
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 sm:px-4 text-base',
  };

  return (
    <button className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;