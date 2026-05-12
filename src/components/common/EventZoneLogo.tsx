interface LogoProps {
  variant?: "full" | "icon" | "small";
  className?: string;
}

export default function EventZoneLogo({ variant = "full", className = "" }: LogoProps) {
  const getLogoSize = () => {
    switch (variant) {
      case "icon":
        return { width: 80, height: "auto" };
      case "small":
        return { width: 60, height: "auto" };
      case "full":
      default:
        return { width: 300, height: "auto" };
    }
  };

  const { width, height } = getLogoSize();

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="/logo.png" 
        alt="Event Zone Logo" 
        style={{ width, height: height as any }}
        className="object-contain"
      />
    </div>
  );
}

