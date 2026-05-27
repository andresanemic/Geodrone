interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export default function SectionLabel({ children, light = false, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`section-label ${light ? "!text-[#FBBB50] before:!bg-[#FBBB50]" : ""} ${className}`}
    >
      {children}
    </span>
  );
}
