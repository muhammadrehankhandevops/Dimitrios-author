import { reveal as revealAttrs } from "./motion";

export const inputClass =
  "mt-[10px] block w-full rounded-[9px] border border-[rgba(190,218,242,0.35)] bg-[rgba(3,20,38,0.79)] px-[18px] font-sans text-[16px] font-medium leading-[28px] tracking-[0.03px] text-snow outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-[rgba(190,218,242,0.77)] focus:border-[rgba(125,216,255,0.8)] focus:bg-[rgba(4,26,48,0.92)] focus:shadow-[0_0_0_4px_rgba(125,216,255,0.14)] xl:px-[21px] xl:text-[18px]";

/** Labelled input / textarea in the site's dark glass style. */
export function Field({
  label,
  name,
  placeholder,
  type = "text",
  textarea = false,
  required = false,
  autoComplete,
  maxLength,
  desktop = "",
  className = "",
  heightClass,
  reveal,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
  /** `xl:` position classes inside a desktop card. */
  desktop?: string;
  className?: string;
  /** Height classes for the control (defaults: 56/64px input, 150/184px textarea). */
  heightClass?: string;
  /** Fade the field in on scroll after this many ms. */
  reveal?: number;
}) {
  return (
    <label
      {...(reveal === undefined ? {} : revealAttrs("up", reveal))}
      className={`block ${desktop} ${className}`}
    >
      <span className="block font-sans text-[17px] font-bold leading-[28px] text-snow xl:text-[19px]">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          rows={5}
          className={`${inputClass} resize-none py-[18px] ${heightClass ?? "h-[150px] xl:h-[184px]"}`}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
          className={`${inputClass} ${heightClass ?? "h-[56px] xl:h-[64px]"}`}
        />
      )}
    </label>
  );
}
