"use client";

import { useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";

interface LeadFormProps {
  compact?: boolean;
  dark?: boolean;
}

export default function LeadForm({ compact = false, dark = false }: LeadFormProps) {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    condition: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", phone: "", address: "", city: "", zip: "", condition: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div className={`text-center py-14 px-6 ${dark ? "text-white" : "text-fg"}`}>
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
          <CheckCircle className="h-10 w-10 text-success" strokeWidth={2.5} />
        </div>
        <h3 className="font-heading text-3xl font-bold mb-3">Thank You!</h3>
        <p className={`text-base leading-relaxed max-w-sm mx-auto ${dark ? "text-white/60" : "text-fg-muted"}`}>
          We&apos;ve received your information and will reach out within 24 hours with your cash offer.
        </p>
      </div>
    );
  }

  const inputBase =
    "w-full px-4 py-3.5 rounded-xl border text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent";
  const inputClass = `${inputBase} ${
    dark
      ? "bg-white/5 border-white/10 text-white placeholder-white/40"
      : "bg-white border-gray-200 text-fg placeholder-gray-400"
  }`;

  const labelClass = `block text-sm font-medium mb-2 ${dark ? "text-white/80" : "text-fg"}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className={labelClass}>
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              required
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      )}

      {compact && (
        <>
          <div>
            <label htmlFor="name-compact" className={labelClass}>
              Full Name *
            </label>
            <input
              id="name-compact"
              type="text"
              required
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="phone-compact" className={labelClass}>
              Phone Number *
            </label>
            <input
              id="phone-compact"
              type="tel"
              required
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputClass}
            />
          </div>
        </>
      )}

      <div>
        <label htmlFor={compact ? "email-compact" : "email"} className={labelClass}>
          Email Address *
        </label>
        <input
          id={compact ? "email-compact" : "email"}
          type="email"
          required
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={compact ? "address-compact" : "address"} className={labelClass}>
          Property Address *
        </label>
        <input
          id={compact ? "address-compact" : "address"}
          type="text"
          required
          placeholder="123 Main St"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          className={inputClass}
        />
      </div>

      {!compact && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className={labelClass}>
                City *
              </label>
              <input
                id="city"
                type="text"
                required
                placeholder="Philadelphia"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="zip" className={labelClass}>
                ZIP Code *
              </label>
              <input
                id="zip"
                type="text"
                required
                placeholder="19101"
                value={formData.zip}
                onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="condition" className={labelClass}>
              Property Condition
            </label>
            <select
              id="condition"
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              className={inputClass}
            >
              <option value="">Select condition...</option>
              <option value="excellent">Excellent - Move-in ready</option>
              <option value="good">Good - Minor repairs needed</option>
              <option value="fair">Fair - Needs some work</option>
              <option value="poor">Poor - Major repairs needed</option>
              <option value="vacant">Vacant / Abandoned</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Additional Details
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="Tell us anything else about your property or situation..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={inputClass}
            />
          </div>
        </>
      )}

      {formState === "error" && (
        <p className="text-red-500 text-sm font-medium">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="w-full py-4 bg-accent text-white rounded-xl font-bold text-lg hover:bg-accent-dark shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5"
      >
        {formState === "submitting" ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Get My Cash Offer
          </>
        )}
      </button>

      <p className={`text-xs text-center ${dark ? "text-white/40" : "text-fg-muted"}`}>
        No obligation. No fees. Your information is kept confidential.
      </p>
    </form>
  );
}
