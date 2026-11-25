
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  HeartPulse,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Clock3,
  CalendarCheck,
  UsersRound,
  ShieldCheck,
  CheckCircle2,
  Activity,
} from "lucide-react";

import type { MedicalShop } from "../../types/shop";

interface ClinicLandingProps {
  shop: MedicalShop;
}

type ModalType = "booking" | "check" | null;

const benefits = [
  {
    icon: CalendarCheck,
    title: "Easy booking",
    description: "Choose a convenient appointment slot.",
  },
  {
    icon: UsersRound,
    title: "Shorter queues",
    description: "Plan your visit with appointment timings.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy first",
    description: "Your personal information deserves protection.",
  },
];

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function ClinicLanding({ shop }: ClinicLandingProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [submitted, setSubmitted] = useState(false);

  function openModal(type: Exclude<ModalType, null>) {
    console.log("Opening modal:", type);
    setSubmitted(false);
    setMenuOpen(false);
    setModalType(type);
  }

  function closeModal() {
    setModalType(null);
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());

    if (modalType === "booking") {
      const bookingData = {
        shopId: shop.id,
        shopCode: shop.shopCode,
        shopName: shop.name,
        patient: {
          name: values.patientName,
          mobile: values.mobile,
          preferredDate: values.preferredDate,
        },
        requestedAt: new Date().toISOString(),
      };

      console.log("BOOK APPOINTMENT:", bookingData);
    }

    if (modalType === "check") {
      const appointmentData = {
        shopId: shop.id,
        shopCode: shop.shopCode,
        bookingReference: values.bookingReference,
        mobile: values.mobile,
        requestedAt: new Date().toISOString(),
      };

      console.log("CHECK APPOINTMENT:", appointmentData);
    }

    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* HEADER */}
      <header className="relative z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-10">
        <a href="#home" className="flex items-center gap-2 font-bold text-blue-950">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-600 text-white">
            <HeartPulse size={16} />
          </span>
          AarogyaOne
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="grid h-9 w-9 place-items-center cursor-pointer rounded-lg border border-slate-200"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {menuOpen && (
          <nav className="absolute right-5 top-12 z-30 grid min-w-44 gap-1 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
            {[
              ["Doctors", "#doctors"],
              ["Why choose us", "#benefits"],
              ["Clinic details", "#clinic"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <div id="home" className="mx-auto w-[calc(100%-60px)] py-5 md:py-8">

        {/* HERO */}
        <section className="grid gap-7 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-50 to-teal-50 p-6 md:grid-cols-2 md:items-center md:gap-10 md:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-[10px] font-bold text-blue-600">
              <CheckCircle2 size={12} />
              Welcome to {shop.name}
            </span>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Your health.
              <br />
              Your doctor.
              <br />
              <span className="text-blue-600">Your time.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
              Book appointments with doctors at {shop.name}.
              Convenient healthcare, just a few steps away.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal("booking")}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Book appointment
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => openModal("check")}
                className="h-11 rounded-lg border cursor-pointer border-slate-200 bg-white px-4 text-xs font-bold hover:bg-slate-50"
              >
                Check appointment
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} />
                Easy appointment booking
              </span>

              <span className="flex items-center gap-1">
                <MapPin size={12} />
                {shop.city}, {shop.state}
              </span>
            </div>
          </div>

          <div className="relative h-56 overflow-hidden rounded-xl shadow-lg md:h-72">
            <Image
              src="/images/doctor-hero.jpg"
              alt="Doctor at a medical clinic"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-2 text-[10px] font-semibold shadow">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Visit {shop.name}
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="relative mx-auto grid w-[96%] grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-lg md:-mt-5 md:grid-cols-3 md:gap-5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
              <Clock3 size={17} />
            </span>
            <div>
              <p className="text-[10px] text-slate-400">Opening hours</p>
              <p className="text-xs font-bold">
                {shop.openingTime} – {shop.closingTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
              <Activity size={17} />
            </span>
            <div>
              <p className="text-[10px] text-slate-400">Location</p>
              <p className="text-xs font-bold">{shop.city}</p>
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-3 md:col-span-1">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange-50 text-orange-500">
              <CalendarCheck size={17} />
            </span>
            <div>
              <p className="text-[10px] text-slate-400">Appointments</p>
              <p className="text-xs font-bold">Contact clinic to book</p>
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <section id="doctors" className="mt-14">
          <span className="text-[10px] font-extrabold tracking-widest text-blue-600">
            OUR DOCTORS
          </span>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Healthcare professionals
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Meet the healthcare professionals at this clinic.
          </p>

          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Doctor information will be available soon.
          </div>
        </section>

        {/* BENEFITS */}
        <section id="benefits" className="mt-14">
          <span className="text-[10px] font-extrabold tracking-widest text-blue-600">
            THOUGHTFUL CARE
          </span>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Healthcare that respects your time
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Icon size={18} />
                </span>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CLINIC DETAILS */}
        <section
          id="clinic"
          className="mt-14 flex flex-col justify-between gap-5 rounded-2xl bg-slate-900 p-6 text-white md:flex-row md:items-center md:p-8"
        >
          <div>
            <span className="text-[10px] font-bold tracking-widest text-blue-300">
              VISIT THE CLINIC
            </span>
            <h2 className="mt-3 text-xl font-semibold">{shop.name}</h2>

            <p className="mt-3 flex items-center gap-2 text-xs text-slate-300">
              <MapPin size={14} />
              {shop.address}, {shop.city}, {shop.state}
            </p>

            <p className="mt-2 flex items-center gap-2 text-xs text-slate-300">
              <Phone size={14} />
              {shop.phone}
            </p>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${shop.address}, ${shop.city}, ${shop.state}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-lg bg-white px-4 text-xs font-bold text-slate-900 hover:bg-slate-100"
          >
            Get directions
            <ArrowRight size={14} />
          </a>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-5 md:px-10">
        <a href="#home" className="flex items-center gap-2 text-xs font-bold text-blue-900">
          <HeartPulse size={17} className="text-blue-600" />
          AarogyaOne
        </a>
        <span className="text-[10px] text-slate-400">
          Quality care, close to home.
        </span>
        <span className="text-[10px] text-blue-600">{shop.name}</span>
      </footer>

      {/* MODAL */}
      {modalType !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative z-[101] w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <X size={17} />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 size={35} className="mx-auto text-emerald-500" />

                <h2 className="mt-4 text-xl font-bold">
                  Data captured successfully
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Check your browser console for submitted data.
                </p>

                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="text-[10px] font-bold tracking-widest text-blue-600">
                  {shop.name}
                </span>

                <h2 id="modal-title" className="mt-2 text-xl font-bold">
                  {modalType === "booking"
                    ? "Book an appointment"
                    : "Check your appointment"}
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  {modalType === "booking"
                    ? "Enter your details to request an appointment."
                    : "Enter your booking reference and registered mobile number."}
                </p>

                <form
                  key={modalType}
                  onSubmit={handleSubmit}
                  className="mt-6 grid gap-4"
                >
                  {modalType === "booking" ? (
                    <>
                      <label className="grid gap-2 text-xs font-semibold">
                        Patient name
                        <input
                          name="patientName"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="name"
                          placeholder="Enter your full name"
                          className={inputClass}
                        />
                      </label>

                      <label className="grid gap-2 text-xs font-semibold">
                        Mobile number
                        <input
                          name="mobile"
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </label>

                      <label className="grid gap-2 text-xs font-semibold">
                        Preferred date
                        <input
                          name="preferredDate"
                          type="date"
                          required
                          min={new Date().toLocaleDateString("en-CA")}
                          className={inputClass}
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <label className="grid gap-2 text-xs font-semibold">
                        Booking reference
                        <input
                          name="bookingReference"
                          type="text"
                          required
                          placeholder="e.g. ARO-10245"
                          className={inputClass}
                        />
                      </label>

                      <label className="grid gap-2 text-xs font-semibold">
                        Registered mobile number
                        <input
                          name="mobile"
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          maxLength={10}
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          className={inputClass}
                        />
                      </label>
                    </>
                  )}

                  <button
                    type="submit"
                    className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    {modalType === "booking"
                      ? "Submit appointment request"
                      : "Find appointment"}
                    <ArrowRight size={14} />
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
