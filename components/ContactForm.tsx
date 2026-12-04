"use client";

import { useState, type FormEvent } from "react";

const inputClass =
  "mt-[10px] block w-full rounded-[9px] border border-[rgba(190,218,242,0.35)] bg-[rgba(3,20,38,0.79)] px-[18px] font-sans text-[16px] font-medium leading-[28px] tracking-[0.03px] text-snow outline-none transition-colors placeholder:text-[rgba(190,218,242,0.77)] focus:border-[rgba(125,216,255,0.8)] xl:px-[21px] xl:text-[18px]";

function Field({
  label,
  name,
  placeholder,
  type = "text",
  textarea = false,
  required = false,
  autoComplete,
  desktop,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  autoComplete?: string;
  /** `xl:` position classes inside the desktop card. */
  desktop: string;
}) {
  return (
    <label className={`block ${desktop}`}>
      <span className="block font-sans text-[17px] font-bold leading-[28px] text-snow xl:text-[19px]">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required={required}
          rows={5}
          className={`${inputClass} h-[150px] resize-none py-[18px] xl:h-[184px]`}
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={`${inputClass} h-[56px] xl:h-[64px]`}
        />
      )}
    </label>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative mx-auto mt-6 w-full max-w-[1140px] rounded-[22px] text-left border border-[rgba(190,218,242,0.24)] bg-[rgba(4,24,44,0.84)] p-6 drop-shadow-[0px_12px_20px_rgba(0,6,17,0.22)] sm:p-10 xl:absolute xl:left-[390px] xl:top-[224px] xl:h-[794px] xl:w-[1140px] xl:max-w-none xl:p-0"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:contents">
        <Field
          label="First Name"
          name="firstName"
          placeholder="Enter your first name"
          autoComplete="given-name"
          required
          desktop="xl:absolute xl:left-[55px] xl:top-[43px] xl:w-[498px]"
        />
        <Field
          label="Last Name"
          name="lastName"
          placeholder="Enter your last name"
          autoComplete="family-name"
          desktop="xl:absolute xl:left-[585px] xl:top-[43px] xl:w-[498px]"
        />
        <div className="md:col-span-2 xl:contents">
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            required
            desktop="xl:absolute xl:left-[55px] xl:top-[171px] xl:w-[1028px]"
          />
        </div>
        <div className="md:col-span-2 xl:contents">
          <Field
            label="Subject"
            name="subject"
            placeholder="What would you like to discuss?"
            desktop="xl:absolute xl:left-[55px] xl:top-[299px] xl:w-[1028px]"
          />
        </div>
        <div className="md:col-span-2 xl:contents">
          <Field
            label="Your Message"
            name="message"
            placeholder="Write your message here..."
            textarea
            required
            desktop="xl:absolute xl:left-[55px] xl:top-[427px] xl:w-[1028px]"
          />
        </div>
        <div className="flex flex-col items-center gap-4 pt-2 md:col-span-2 xl:contents">
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-primary disabled:opacity-60 xl:absolute xl:left-[453px] xl:top-[685px] xl:w-[232px] xl:px-[33px]"
          >
            <span>{status === "sending" ? "SENDING…" : "SEND MESSAGE"}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/assets/arrow-dark-2.svg" width={22} height={22} />
          </button>
          <p
            role="status"
            aria-live="polite"
            className={`body-copy text-center text-[15px] leading-[24px] xl:absolute xl:inset-x-0 xl:top-[757px] ${
              status === "error" ? "text-[#ffb4b4]" : "text-sky"
            }`}
          >
            {status === "sent" && "Thank you — your message has been sent."}
            {status === "error" && error}
          </p>
        </div>
      </div>
    </form>
  );
}
