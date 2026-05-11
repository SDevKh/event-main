interface LogoProps {
  variant?: "full" | "icon" | "small";
  className?: string;
}

export default function EventZoneLogo({ variant = "full", className = "" }: LogoProps) {
  const blueColor = "#00ADEF";
  const blackColor = "#1A1818";
  const serifFont = "'Cormorant Garamond', serif";
  const sansFont = "'Inter', sans-serif";

  // Shared Logo Content
  const LogoContent = ({ isSmall = false }) => (
    <svg
      viewBox="0 0 600 480"
      width={isSmall ? "60" : "300"}
      height={isSmall ? "48" : "240"}
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm overflow-visible"
    >
      <defs>
        <clipPath id="topClip">
          <rect x="-100" y="-100" width="800" height="340" />
        </clipPath>
        <clipPath id="bottomClip">
          <rect x="-100" y="240" width="800" height="400" />
        </clipPath>
      </defs>

      {/* Background EZ - Top (Blue) */}
      <text
        x="300"
        y="260"
        fontFamily={serifFont}
        fontSize="440"
        fontWeight="800"
        textAnchor="middle"
        fill={blueColor}
        clipPath="url(#topClip)"
        style={{ letterSpacing: "-20px" }}
      >
        EZ
      </text>

      {/* Background EZ - Bottom (Black) */}
      <text
        x="300"
        y="260"
        fontFamily={serifFont}
        fontSize="440"
        fontWeight="800"
        textAnchor="middle"
        fill={blackColor}
        clipPath="url(#bottomClip)"
        style={{ letterSpacing: "-20px" }}
      >
        EZ
      </text>

      {/* White background strip for clarity behind main text */}
      <rect x="0" y="200" width="600" height="80" fill="white" opacity="0.9" />

      {/* EVENT ZONE Main Text */}
      <text
        x="300"
        y="245"
        fontFamily={serifFont}
        fontSize="76"
        fontWeight="700"
        textAnchor="middle"
        fill={blackColor}
        style={{ letterSpacing: "4px" }}
      >
        EVENT ZONE
      </text>

      {/* Tagline */}
      <text
        x="300"
        y="420"
        fontFamily={sansFont}
        fontSize="38"
        textAnchor="middle"
      >
        <tspan fill={blackColor}>by: </tspan>
        <tspan fill={blackColor} fontWeight="900">design</tspan>
        <tspan fill={blueColor} fontWeight="900">Media</tspan>
        <tspan fill={blueColor}> & Events</tspan>
      </text>
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <svg
          viewBox="0 0 600 350"
          width="80"
          height="46"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            x="300"
            y="260"
            fontFamily={serifFont}
            fontSize="440"
            fontWeight="800"
            textAnchor="middle"
            fill={blueColor}
            clipPath="inset(0 0 46% 0)"
            style={{ letterSpacing: "-20px" }}
          >
            EZ
          </text>
          <text
            x="300"
            y="260"
            fontFamily={serifFont}
            fontSize="440"
            fontWeight="800"
            textAnchor="middle"
            fill={blackColor}
            clipPath="inset(54% 0 0 0)"
            style={{ letterSpacing: "-20px" }}
          >
            EZ
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "small") {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <LogoContent isSmall={true} />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <LogoContent />
    </div>
  );
}
