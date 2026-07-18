"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  Users,
  Calendar,
  Clock,
  PartyPopper,
  MessageSquare,
  Check,
  Loader2,
} from "lucide-react";
import { restaurant } from "@/data/restaurant";

const occasions = [
  "Casual Dining",
  "Birthday",
  "Anniversary",
  "Date Night",
  "Family Gathering",
  "Corporate",
  "Other",
];

type Status = "idle" | "submitting" | "success";

const inputBase =
  "w-full rounded-2xl border border-white/10 bg-surface py-3.5 pl-11 pr-4 font-body text-sm text-cream outline-none transition-colors placeholder:text-grey focus:border-gold";

export default function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "2",
    date: "",
    time: "",
    occasion: "Casual Dining",
    message: "",
  });

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    // Front-end demo submit. Wire to an API route / booking provider here.
    setTimeout(() => setStatus("success"), 1400);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex min-h-[520px] flex-col items-center justify-center rounded-[2rem] border border-white/5 bg-surface p-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-ink"
            >
              <Check size={38} strokeWidth={3} />
            </motion.div>
            <h3 className="mt-7 font-display text-3xl text-cream">
              Your table is being arranged.
            </h3>
            <p className="mt-3 max-w-md font-accent text-lg text-grey">
              Thank you, {form.name.split(" ")[0] || "friend"}. We&apos;ve received
              your request for {form.guests} on {form.date || "your chosen day"}.
              Our team will call you shortly to confirm.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${restaurant.phone}`}
                className="rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-ink transition-colors hover:bg-gold-soft"
              >
                Call to Confirm Now
              </a>
              <button
                onClick={() => {
                  setStatus("idle");
                  setForm((f) => ({ ...f, name: "", phone: "", message: "" }));
                }}
                className="rounded-full glass px-6 py-3 font-body text-sm text-cream transition-colors hover:text-gold"
              >
                Make Another Booking
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-[2rem] border border-white/5 bg-surface p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <Field icon={<User size={17} />}>
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Full name"
                  aria-label="Full name"
                  className={inputBase}
                />
              </Field>
              {/* Phone */}
              <Field icon={<Phone size={17} />}>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="Phone number"
                  aria-label="Phone number"
                  className={inputBase}
                />
              </Field>
              {/* Email */}
              <Field icon={<Mail size={17} />}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="Email (optional)"
                  aria-label="Email"
                  className={inputBase}
                />
              </Field>
              {/* Guests */}
              <Field icon={<Users size={17} />}>
                <select
                  value={form.guests}
                  onChange={(e) => update("guests", e.target.value)}
                  aria-label="Number of guests"
                  className={`${inputBase} appearance-none`}
                >
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={String(n)} className="bg-surface">
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                  <option value="20+" className="bg-surface">
                    20+ Guests (Event)
                  </option>
                </select>
              </Field>
              {/* Date */}
              <Field icon={<Calendar size={17} />}>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  aria-label="Date"
                  className={`${inputBase} [color-scheme:dark]`}
                />
              </Field>
              {/* Time */}
              <Field icon={<Clock size={17} />}>
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                  aria-label="Time"
                  className={`${inputBase} [color-scheme:dark]`}
                />
              </Field>
              {/* Occasion */}
              <Field icon={<PartyPopper size={17} />} className="sm:col-span-2">
                <select
                  value={form.occasion}
                  onChange={(e) => update("occasion", e.target.value)}
                  aria-label="Occasion"
                  className={`${inputBase} appearance-none`}
                >
                  {occasions.map((o) => (
                    <option key={o} value={o} className="bg-surface">
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              {/* Message */}
              <Field icon={<MessageSquare size={17} />} className="sm:col-span-2" top>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Any special request? (a surprise cake, terrace seating, high chair…)"
                  aria-label="Message"
                  rows={4}
                  className={`${inputBase} resize-none pt-3.5`}
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 font-body text-sm font-semibold text-ink transition-colors hover:bg-gold-soft disabled:opacity-70"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Reserving your table…
                </>
              ) : (
                "Confirm Reservation"
              )}
            </button>
            <p className="mt-4 text-center font-body text-xs text-grey">
              Prefer to talk? Call us at{" "}
              <a href={`tel:${restaurant.phone}`} className="text-gold">
                {restaurant.phoneDisplay}
              </a>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  children,
  icon,
  className,
  top,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
  top?: boolean;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <span
        className={`pointer-events-none absolute left-4 text-gold ${
          top ? "top-4" : "top-1/2 -translate-y-1/2"
        }`}
      >
        {icon}
      </span>
      {children}
    </div>
  );
}
