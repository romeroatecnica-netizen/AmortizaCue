interface AmortizaCueSvgProps {
  heading: string;
  extraPaymentLabel: string;
  lowerBranchTitle: string;
  lowerBranchDesc: string;
  shorterBranchTitle: string;
  shorterBranchDesc: string;
  resultCashflow: string;
  resultMaxSavings: string;
}

export function AmortizaCueSvg({
  heading,
  extraPaymentLabel,
  lowerBranchTitle,
  lowerBranchDesc,
  shorterBranchTitle,
  shorterBranchDesc,
  resultCashflow,
  resultMaxSavings,
}: AmortizaCueSvgProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-flat print-break-avoid">
      <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4">{heading}</h2>
      <div className="w-full overflow-x-auto" dir="ltr">
        <svg
          viewBox="0 0 720 206"
          className="w-full min-w-[540px] h-auto block"
          role="img"
          aria-label={heading}
        >
          {/* Left Source Node: Extra Prepayment */}
          <rect
            x="12"
            y="68"
            width="164"
            height="70"
            rx="10"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text
            x="94"
            y="99"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="13"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {extraPaymentLabel}
          </text>
          <text
            x="94"
            y="119"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            -100% Principal
          </text>

          {/* Connecting Branches */}
          <path
            d="M 176 103 C 224 103, 212 46, 256 46"
            fill="none"
            stroke="#1E40AF"
            strokeWidth="2"
          />
          <path
            d="M 176 103 C 224 103, 212 160, 256 160"
            fill="none"
            stroke="#059669"
            strokeWidth="2"
          />

          {/* Top Branch: Lower Payment */}
          <rect
            x="256"
            y="12"
            width="224"
            height="68"
            rx="10"
            fill="#EFF6FF"
            stroke="#93C5FD"
            strokeWidth="1.5"
          />
          <text
            x="368"
            y="40"
            textAnchor="middle"
            fill="#1E40AF"
            fontSize="13"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {lowerBranchTitle}
          </text>
          <text
            x="368"
            y="60"
            textAnchor="middle"
            fill="#1E3A8A"
            fontSize="11"
            fontFamily="DM Sans, sans-serif"
          >
            {lowerBranchDesc}
          </text>

          {/* Connector to Top Outcome */}
          <line x1="480" y1="46" x2="516" y2="46" stroke="#1E40AF" strokeWidth="2" />
          <polygon points="514,41 524,46 514,51" fill="#1E40AF" />

          <rect
            x="524"
            y="18"
            width="184"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke="#BFDBFE"
            strokeWidth="1.5"
          />
          <text
            x="616"
            y="50"
            textAnchor="middle"
            fill="#1E40AF"
            fontSize="12"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            {resultCashflow}
          </text>

          {/* Bottom Branch: Shorter Term */}
          <rect
            x="256"
            y="126"
            width="224"
            height="68"
            rx="10"
            fill="#ECFDF5"
            stroke="#6EE7B7"
            strokeWidth="1.5"
          />
          <text
            x="368"
            y="154"
            textAnchor="middle"
            fill="#047857"
            fontSize="13"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {shorterBranchTitle}
          </text>
          <text
            x="368"
            y="174"
            textAnchor="middle"
            fill="#065F46"
            fontSize="11"
            fontFamily="DM Sans, sans-serif"
          >
            {shorterBranchDesc}
          </text>

          {/* Connector to Bottom Outcome */}
          <line x1="480" y1="160" x2="516" y2="160" stroke="#059669" strokeWidth="2" />
          <polygon points="514,155 524,160 514,165" fill="#059669" />

          <rect
            x="524"
            y="132"
            width="184"
            height="56"
            rx="10"
            fill="#FFFFFF"
            stroke="#A7F3D0"
            strokeWidth="1.5"
          />
          <text
            x="616"
            y="164"
            textAnchor="middle"
            fill="#047857"
            fontSize="12"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            {resultMaxSavings}
          </text>
        </svg>
      </div>
    </section>
  );
}
