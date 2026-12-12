import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { MOTION_EASE } from '../motion/config';
import {
  AccentLine,
  SectionReveal,
  SplitTextReveal,
} from '../components/motion/MotionPrimitives';
import { ActionButton } from '../components/ActionButton';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  vehicle: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RECIPIENT_EMAIL = 'bunnyj335@gmail.com';
// Web3Forms public access key: safe for client-side bundles as it can only forward to the verified recipient email.
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY?.trim() ||
  'c80f055b-2fdc-48f3-ae84-d8da2d910e13';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();

  const initialVehicleParam = searchParams.get('vehicle');
  const matchedVehicle = VEHICLES.find((v) => v.slug === initialVehicleParam);

  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    vehicle: matchedVehicle ? matchedVehicle.name : 'KINETIX X1',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (matchedVehicle) {
      setFormData((prev) => ({ ...prev, vehicle: matchedVehicle.name }));
    }
  }, [matchedVehicle]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email =
        'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (data.phone.trim()) {
      const cleaned = data.phone.replace(/[\s\-().+]/g, '');
      if (!/^\d{7,15}$/.test(cleaned)) {
        nextErrors.phone =
          'Optional phone number must contain 7 to 15 digits.';
      }
    }

    if (!data.message.trim()) {
      nextErrors.message =
        'Please include a brief message regarding your enquiry.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSubmitError(null);
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || submittedRecord) return;

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Kinetix Motors Private Enquiry — ${formData.vehicle}`,
          from_name: `Kinetix Motors Concierge (${formData.fullName})`,
          replyto: formData.email,
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          vehicle: formData.vehicle,
          message: formData.message,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to dispatch enquiry.');
      }

      setSubmittedRecord({ ...formData });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Network error while dispatching your enquiry.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setSubmitError(null);
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      phone: '',
      message: '',
    }));
    setErrors({});
  };

  const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
    `Kinetix Motors Private Enquiry — ${formData.vehicle}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${
      formData.phone || 'N/A'
    }\nVehicle: ${formData.vehicle}\n\nMessage:\n${formData.message}`
  )}`;

  const fieldAnim = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: MOTION_EASE.cinematic },
        };

  return (
    <div className="bg-[#08090B] pt-28 pb-24 text-[#E8EAED]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Executive Contact Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <Link
                to="/"
                className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9CA3AF] transition-colors hover:text-[#E8EAED]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>Return Home</span>
              </Link>

              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#3B82F6]">
                Private Consultation
              </p>
              <SplitTextReveal
                as="h1"
                immediate
                text="Experience Kinetix."
                className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#E8EAED] sm:text-5xl"
              />
              <AccentLine className="mt-6 w-28" />
            </div>

            <SectionReveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#9CA3AF]">
                Connect directly with our executive concierge regarding private
                viewings, bespoke specifications, or engineering consultations
                across the Kinetix X1, GT, and EON lineup.
              </p>
            </SectionReveal>

            {/* Executive Officer Card */}
            <SectionReveal delay={0.16}>
              <div className="space-y-5 rounded-sm border border-[#292D33] bg-[#111317] p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#3B82F6]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
                      Executive Leadership
                    </p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-[#E8EAED]">
                      Jaswanth Thiriveedhi
                    </h2>
                    <p className="text-xs text-[#9CA3AF]">
                      Managing Director &amp; Chief Engineering Officer
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#292D33] pt-4">
                  <a
                    href="tel:+919381772114"
                    className="group flex items-center gap-3 text-sm text-[#E8EAED]/90 transition-colors hover:text-[#3B82F6]"
                  >
                    <Phone className="h-4 w-4 text-[#3B82F6]" />
                    <span className="font-mono text-xs tracking-wide">
                      +91 93817 72114
                    </span>
                  </a>
                  <a
                    href={`mailto:${RECIPIENT_EMAIL}`}
                    className="group flex items-center gap-3 text-sm text-[#E8EAED]/90 transition-colors hover:text-[#3B82F6]"
                  >
                    <Mail className="h-4 w-4 text-[#3B82F6]" />
                    <span className="font-mono text-xs tracking-wide">
                      {RECIPIENT_EMAIL}
                    </span>
                  </a>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.08}>
              <div className="relative overflow-hidden rounded-sm border border-[#292D33] bg-[#181B20] p-6 sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
                />

                <AnimatePresence mode="wait">
                  {submittedRecord ? (
                    <motion.div
                      key="enquiry-success"
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, y: 18, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.48, ease: MOTION_EASE.cinematic }}
                      className="space-y-6 py-4"
                    >
                      <motion.div
                        initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.1,
                          ease: MOTION_EASE.precision,
                        }}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#3B82F6]/50 bg-[#3B82F6]/15 text-[#3B82F6]"
                      >
                        <CheckCircle2 className="h-6 w-6" />
                      </motion.div>

                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#3B82F6]">
                          Enquiry Dispatched
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-semibold text-[#E8EAED] sm:text-3xl">
                          Thank You, {submittedRecord.fullName}.
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                          Your private enquiry for{' '}
                          <span className="text-[#E8EAED]">
                            {submittedRecord.vehicle}
                          </span>{' '}
                          has been sent to Jaswanth Thiriveedhi&apos;s executive
                          office ({RECIPIENT_EMAIL}). We will respond shortly.
                        </p>
                      </div>

                      <div className="space-y-2.5 rounded-sm border border-[#292D33] bg-[#111317] p-5 text-xs">
                        <div className="flex justify-between gap-4 border-b border-[#292D33]/80 pb-2">
                          <span className="font-mono uppercase text-[#9CA3AF]">
                            Vehicle
                          </span>
                          <span className="font-medium text-[#E8EAED]">
                            {submittedRecord.vehicle}
                          </span>
                        </div>
                        <div className="flex justify-between gap-4 border-b border-[#292D33]/80 pb-2">
                          <span className="font-mono uppercase text-[#9CA3AF]">
                            Email
                          </span>
                          <span className="font-medium text-[#E8EAED]">
                            {submittedRecord.email}
                          </span>
                        </div>
                        {submittedRecord.phone && (
                          <div className="flex justify-between gap-4 border-b border-[#292D33]/80 pb-2">
                            <span className="font-mono uppercase text-[#9CA3AF]">
                              Phone
                            </span>
                            <span className="font-medium text-[#E8EAED]">
                              {submittedRecord.phone}
                            </span>
                          </div>
                        )}
                        <div className="pt-1">
                          <span className="font-mono uppercase text-[#9CA3AF]">
                            Message
                          </span>
                          <p className="mt-1 text-[#E8EAED]/90">
                            {submittedRecord.message}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-2">
                        <ActionButton
                          type="button"
                          variant="secondary"
                          onClick={handleReset}
                        >
                          Submit Another Enquiry
                        </ActionButton>
                        <ActionButton to="/" variant="ghost">
                          Back To Home
                        </ActionButton>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="enquiry-form"
                      noValidate
                      onSubmit={handleSubmit}
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div className="grid gap-6 sm:grid-cols-2">
                        {/* Full Name */}
                        <motion.div {...fieldAnim(0.06)}>
                          <label
                            htmlFor="fullName"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-[#E8EAED]"
                          >
                            Full Name <span className="text-[#3B82F6]">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="fullName"
                              name="fullName"
                              type="text"
                              autoComplete="name"
                              required
                              value={formData.fullName}
                              onChange={(e) =>
                                handleChange('fullName', e.target.value)
                              }
                              aria-invalid={Boolean(errors.fullName)}
                              aria-describedby={
                                errors.fullName ? 'fullName-error' : undefined
                              }
                              placeholder="Your Full Name"
                              className={`peer w-full rounded-sm border bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] placeholder-[#9CA3AF]/50 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                                errors.fullName
                                  ? 'border-red-400/80'
                                  : 'border-[#292D33]'
                              }`}
                            />
                            <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-300 peer-focus:scale-x-100" />
                          </div>
                          <AnimatePresence>
                            {errors.fullName && (
                              <motion.p
                                id="fullName-error"
                                role="alert"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-400"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                {errors.fullName}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>

                        {/* Email Address */}
                        <motion.div {...fieldAnim(0.12)}>
                          <label
                            htmlFor="email"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-[#E8EAED]"
                          >
                            Email Address{' '}
                            <span className="text-[#3B82F6]">*</span>
                          </label>
                          <div className="relative">
                            <input
                              id="email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                handleChange('email', e.target.value)
                              }
                              aria-invalid={Boolean(errors.email)}
                              aria-describedby={
                                errors.email ? 'email-error' : undefined
                              }
                              placeholder="you@domain.com"
                              className={`peer w-full rounded-sm border bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] placeholder-[#9CA3AF]/50 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                                errors.email
                                  ? 'border-red-400/80'
                                  : 'border-[#292D33]'
                              }`}
                            />
                            <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-300 peer-focus:scale-x-100" />
                          </div>
                          <AnimatePresence>
                            {errors.email && (
                              <motion.p
                                id="email-error"
                                role="alert"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-400"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                {errors.email}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        {/* Phone Number */}
                        <motion.div {...fieldAnim(0.18)}>
                          <label
                            htmlFor="phone"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-[#E8EAED]"
                          >
                            Phone Number{' '}
                            <span className="text-[#9CA3AF]">(Optional)</span>
                          </label>
                          <div className="relative">
                            <input
                              id="phone"
                              name="phone"
                              type="tel"
                              autoComplete="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                handleChange('phone', e.target.value)
                              }
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={
                                errors.phone ? 'phone-error' : undefined
                              }
                              placeholder="+91 93817 72114"
                              className={`peer w-full rounded-sm border bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] placeholder-[#9CA3AF]/50 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                                errors.phone
                                  ? 'border-red-400/80'
                                  : 'border-[#292D33]'
                              }`}
                            />
                            <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-300 peer-focus:scale-x-100" />
                          </div>
                          <AnimatePresence>
                            {errors.phone && (
                              <motion.p
                                id="phone-error"
                                role="alert"
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-400"
                              >
                                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                {errors.phone}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>

                        {/* Vehicle of Interest */}
                        <motion.div {...fieldAnim(0.24)}>
                          <label
                            htmlFor="vehicle"
                            className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-[#E8EAED]"
                          >
                            Vehicle of Interest
                          </label>
                          <select
                            id="vehicle"
                            name="vehicle"
                            value={formData.vehicle}
                            onChange={(e) =>
                              handleChange('vehicle', e.target.value)
                            }
                            className="w-full rounded-sm border border-[#292D33] bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] transition-colors focus:border-[#3B82F6] focus:outline-none"
                          >
                            {VEHICLES.map((v) => (
                              <option key={v.slug} value={v.name}>
                                {v.name} — {v.category}
                              </option>
                            ))}
                            <option value="General Kinetix Motors Enquiry">
                              General Kinetix Motors Enquiry
                            </option>
                          </select>
                        </motion.div>
                      </div>

                      {/* Message */}
                      <motion.div {...fieldAnim(0.3)}>
                        <label
                          htmlFor="message"
                          className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-[#E8EAED]"
                        >
                          Message <span className="text-[#3B82F6]">*</span>
                        </label>
                        <div className="relative">
                          <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            value={formData.message}
                            onChange={(e) =>
                              handleChange('message', e.target.value)
                            }
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={
                              errors.message ? 'message-error' : undefined
                            }
                            placeholder="Tell us which Kinetix model, exterior finish, or engineering details you would like to explore..."
                            className={`peer w-full resize-y rounded-sm border bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] placeholder-[#9CA3AF]/50 transition-colors focus:border-[#3B82F6] focus:outline-none ${
                              errors.message
                                ? 'border-red-400/80'
                                : 'border-[#292D33]'
                            }`}
                          />
                          <span className="pointer-events-none absolute bottom-1.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#3B82F6] transition-transform duration-300 peer-focus:scale-x-100" />
                        </div>
                        <AnimatePresence>
                          {errors.message && (
                            <motion.p
                              id="message-error"
                              role="alert"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="mt-2 inline-flex items-center gap-1.5 text-xs text-red-400"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              {errors.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Submit Error Banner with direct mailto fallback */}
                      <AnimatePresence>
                        {submitError && (
                          <motion.div
                            role="alert"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-3 rounded-sm border border-red-400/50 bg-red-950/20 p-4 text-xs text-red-300"
                          >
                            <div className="flex items-start gap-2">
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                              <p>{submitError}</p>
                            </div>
                            <a
                              href={mailtoHref}
                              className="inline-flex items-center gap-2 rounded-sm border border-[#3B82F6] bg-[#3B82F6]/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8EAED] transition-colors hover:bg-[#3B82F6]"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Send Directly via Email Client</span>
                            </a>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <motion.div
                        {...fieldAnim(0.36)}
                        className="flex flex-col gap-4 border-t border-[#292D33] pt-6 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <p className="font-mono text-[11px] text-[#9CA3AF]">
                          Direct Dispatch · Executive Concierge
                        </p>

                        <ActionButton
                          type="submit"
                          variant="primary"
                          disabled={isSubmitting}
                          icon={
                            isSubmitting ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Send className="h-4 w-4" />
                            )
                          }
                        >
                          {isSubmitting
                            ? 'Sending Enquiry...'
                            : 'Send Private Enquiry'}
                        </ActionButton>
                      </motion.div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </div>
  );
};
