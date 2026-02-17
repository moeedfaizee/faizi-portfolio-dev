type Props = {
  children: React.ReactNode;
  bg?: string;
  curveFill?: string;
};

export default function CurveSection({
  children,
  bg = "bg-white",
  curveFill = "#ffffff",
}: Props) {
  return (
    <section className={`relative py-24 overflow-hidden ${bg}`}>

      {/* TOP CURVE */}
      <div className="absolute top-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[80px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C480,120 960,0 1440,120 L1440,0 L0,0 Z"
            fill={curveFill}
          />
        </svg>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {children}
      </div>

      {/* BOTTOM CURVE */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[80px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 C480,0 960,120 1440,0 L1440,120 L0,120 Z"
            fill={curveFill}
          />
        </svg>
      </div>

    </section>
  );
}
