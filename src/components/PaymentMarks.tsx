interface PaymentMarksProps {
  label: string;
}

export function PaymentMarks({ label }: PaymentMarksProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[#5A667A]"
    >
      {/* VISA */}
      <svg
        viewBox="0 0 54 18"
        className="h-4 w-auto transition-colors duration-150 hover:text-[#0B162C]"
        role="img"
        aria-label="Visa"
      >
        <text
          x="0"
          y="15"
          fill="currentColor"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="18"
          letterSpacing="-0.04em"
        >
          VISA
        </text>
      </svg>

      {/* Mastercard */}
      <svg
        viewBox="0 0 32 20"
        className="h-[19px] w-auto opacity-85 transition-opacity duration-150 hover:opacity-100"
        role="img"
        aria-label="Mastercard"
      >
        <circle cx="11" cy="10" r="8" fill="#525E72" />
        <circle cx="21" cy="10" r="8" fill="#8C97A8" fillOpacity="0.82" />
      </svg>

      {/* Apple Pay */}
      <svg
        viewBox="0 0 56 22"
        className="h-[18px] w-auto transition-colors duration-150 hover:text-[#0B162C]"
        role="img"
        aria-label="Apple Pay"
      >
        <path
          d="M11.7 5.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2zm.9 1.4c-1.4-.1-2.6.8-3.2.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.5 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.6.7 2.8.7 1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.4 1.2-2.4 0 0-2.3-.9-2.3-3.5 0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.6-3.3-1.6z"
          fill="currentColor"
        />
        <text
          x="19.5"
          y="16.5"
          fill="currentColor"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="14.5"
          letterSpacing="-0.02em"
        >
          Pay
        </text>
      </svg>

      {/* PayPal */}
      <svg
        viewBox="0 0 22 24"
        className="h-[19px] w-auto transition-colors duration-150 hover:text-[#0B162C]"
        role="img"
        aria-label="PayPal"
      >
        <path
          d="M6.8 20.8H3.4a.5.5 0 0 1-.5-.6L5.5 3.6A1 1 0 0 1 6.5 2.8h6.4c3 0 4.8 1.5 4.3 4.5-.5 3.1-2.7 4.9-5.9 4.9H9l-1.2 7.8a.9.9 0 0 1-1 .8z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <path
          d="M17.9 7.6c-.4 3-2.5 5.1-5.8 5.1h-2l-1.2 7.6-.2 1.1a.4.4 0 0 0 .4.5h2.9a.9.9 0 0 0 .9-.7l.8-5.1a.9.9 0 0 1 .9-.7h1.1c2.8 0 4.9-1.4 5.4-4.7.3-1.6-.2-2.7-1.2-3.4-.5-.3-1.2-.5-2-.6v.9z"
          fill="currentColor"
          fillOpacity="0.5"
        />
      </svg>

      {/* Alipay */}
      <svg
        viewBox="0 0 24 24"
        className="h-[19px] w-auto transition-colors duration-150 hover:text-[#0B162C]"
        role="img"
        aria-label="Alipay"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" fillOpacity="0.88" />
        <text
          x="12"
          y="16.3"
          textAnchor="middle"
          fill="#FAF7F1"
          fontFamily="Noto Sans SC, sans-serif"
          fontWeight="700"
          fontSize="12"
        >
          支
        </text>
      </svg>

      {/* WeChat Pay */}
      <svg
        viewBox="0 0 24 24"
        className="h-[19px] w-auto transition-colors duration-150 hover:text-[#0B162C]"
        role="img"
        aria-label="WeChat Pay"
      >
        <path
          d="M12 3.2C6.9 3.2 2.8 6.7 2.8 11c0 2.4 1.3 4.6 3.4 6l-.8 2.8 3-1.6c1.1.4 2.3.6 3.6.6 5.1 0 9.2-3.5 9.2-7.8S17.1 3.2 12 3.2z"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <path
          d="M8.4 11.4l2.4 2.2 4.8-4.4"
          fill="none"
          stroke="#FAF7F1"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
