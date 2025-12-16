interface PillButtonProps {
  label: string;
  variant?: 'black' | 'white';
  onClick?: () => void;
}

export function PillButton({ label, variant = 'white', onClick }: PillButtonProps) {
  return (
    <button 
      className={`
        px-5 py-2.5 rounded-full transition-all cursor-pointer
        ${variant === 'black' 
          ? 'bg-black text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95' 
          : 'bg-white text-gray-700 shadow-sm hover:shadow-md hover:bg-gray-50 active:scale-95'
        }
      `}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
