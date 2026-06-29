import { Link } from "react-router-dom";
import Logo from "./Logo";
import { companyInfo } from "../data/projects";

export default function BrandMark({
  light = false,
  linkToHome = false,
  showTagline = true,
  logoClassName = "h-12 w-auto max-w-[130px] object-contain",
  className = "",
}) {
  const content = (
    <div className={`flex items-center gap-3 ${className}`}>
      <Logo className={logoClassName} />
      <div className="min-w-0">
        <div
          className={`text-sm sm:text-base font-semibold leading-tight tracking-wide ${
            light ? "text-white" : "text-nbe-dark"
          }`}
        >
          {companyInfo.name}
        </div>
        {showTagline && (
          <div className="text-[10px] text-nbe-gold tracking-[0.18em] uppercase mt-0.5">
            {companyInfo.tagline}
          </div>
        )}
      </div>
    </div>
  );

  if (linkToHome) {
    return (
      <Link to="/" className="inline-flex shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
