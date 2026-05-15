import type { Metadata } from "next";
import { BookingSection } from "./BookingSection";

export const metadata: Metadata = {
  title: "Booking",
};

export default function BookingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-brand-ink">Booking</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-deep/85">
        Pick a service below, then send a repair request. Your booking is saved in our database and we will
        contact you by email.
      </p>
      <BookingSection />
    </div>
  );
}
