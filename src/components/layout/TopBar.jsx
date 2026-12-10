import SmartLink from "@/components/shared/SmartLink";

export default function TopBar({
  label,
  message,
  ctaLabel,
  ctaHref,
}) {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-header">
          <span>{label}</span>
          <p data-message={message}>{message}</p>
          {/* A button without a real link (empty or "#" in Strapi) is hidden rather than shown dead. */}
          {ctaLabel && ctaHref && ctaHref.trim() !== "#" && <SmartLink href={ctaHref}>{ctaLabel}</SmartLink>}
        </div>
      </div>
    </div>
  );
}
