"use server";

import { siteConfig } from "@/config/site";
import { content } from "@/data/content";
import { sendEmail } from "@/lib/email";
import type { FormState } from "@/lib/form-state";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const field = (fd: FormData, name: string, max = 200) =>
  String(fd.get(name) ?? "")
    .trim()
    .slice(0, max);

const asStrings = (obj: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, String(v)]));

export async function submitReservation(_prev: FormState, formData: FormData): Promise<FormState> {
  // Hidden field humans never fill in: silently drop bots.
  if (field(formData, "company")) return { status: "success", message: content.reservations.successMessage };

  const data = {
    name: field(formData, "name", 100),
    email: field(formData, "email", 150),
    phone: field(formData, "phone", 40),
    date: field(formData, "date", 10),
    time: field(formData, "time", 5),
    guests: Number(field(formData, "guests", 3)),
    notes: field(formData, "notes", 1000),
  };

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email.";
  if (data.phone.replace(/\D/g, "").length < 6) errors.phone = "Please enter a valid phone number.";
  if (!DATE_RE.test(data.date)) {
    errors.date = "Please choose a date.";
  } else {
    // Compare against yesterday (UTC) so guests in any timezone can book for "today".
    const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
    if (data.date < yesterday) errors.date = "Please choose a date in the future.";
  }
  if (!siteConfig.reservations.timeSlots.includes(data.time)) errors.time = "Please choose a time.";
  if (!Number.isInteger(data.guests) || data.guests < 1 || data.guests > siteConfig.reservations.maxGuests)
    errors.guests = `Please choose 1–${siteConfig.reservations.maxGuests} guests.`;

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: errors, values: asStrings(data) };
  }

  const result = await sendEmail({
    subject: `New booking request: ${data.name}, ${data.guests} guests, ${data.date} ${data.time}`,
    replyTo: data.email,
    text: [
      `New table booking request via ${siteConfig.name} website`,
      "",
      `Name:   ${data.name}`,
      `Email:  ${data.email}`,
      `Phone:  ${data.phone}`,
      `Date:   ${data.date}`,
      `Time:   ${data.time}`,
      `Guests: ${data.guests}`,
      "",
      `Notes:`,
      data.notes || "-",
    ].join("\n"),
  });

  if (!result.ok) return { status: "error", message: result.error, values: asStrings(data) };
  return { status: "success", message: content.reservations.successMessage };
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  if (field(formData, "company")) return { status: "success", message: content.contact.successMessage };

  const data = {
    name: field(formData, "name", 100),
    email: field(formData, "email", 150),
    subject: field(formData, "subject", 150),
    message: field(formData, "message", 3000),
  };

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email.";
  if (data.message.length < 5) errors.message = "Please enter a message.";

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: errors, values: data };
  }

  const result = await sendEmail({
    subject: `Website message: ${data.subject || "New enquiry"} (from ${data.name})`,
    replyTo: data.email,
    text: [
      `New message via ${siteConfig.name} website`,
      "",
      `Name:    ${data.name}`,
      `Email:   ${data.email}`,
      `Subject: ${data.subject || "-"}`,
      "",
      data.message,
    ].join("\n"),
  });

  if (!result.ok) return { status: "error", message: result.error, values: data };
  return { status: "success", message: content.contact.successMessage };
}
