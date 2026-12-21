interface BrandMarkProps {
  className?: string;
}

export function BrandShieldIcon({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2L36 8.5V21.5C36 31.8 29.1 38.7 20 42C10.9 38.7 4 31.8 4 21.5V8.5L20 2Z"
        fill="#0d1d35"
      />
      <path
        d="M20 5L33 10.3V21.2C33 29.8 27.3 35.6 20 38.5C12.7 35.6 7 29.8 7 21.2V10.3L20 5Z"
        fill="#f26419"
      />
      <path
        d="M21.2 12.2C21.2 12.2 26.8 17.5 26.8 23.1C26.8 27.2 23.8 30.4 20 30.4C16.2 30.4 13.2 27.5 13.2 23.6C13.2 20.6 15.1 18.2 16.4 17.1C16.3 18.8 16.9 20.1 18 20.8C17.8 17.6 19.3 14.3 21.2 12.2Z"
        fill="#ffffff"
      />
      <path
        d="M20.3 21.1C21.7 22.4 22.7 24.1 22.7 25.6C22.7 27.3 21.5 28.5 20 28.5C18.5 28.5 17.3 27.3 17.3 25.7C17.3 24.1 18.8 22.6 20.3 21.1Z"
        fill="#0d1d35"
      />
    </svg>
  );
}
