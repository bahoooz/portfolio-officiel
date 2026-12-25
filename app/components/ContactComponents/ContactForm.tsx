"use client";

import emailjs from "@emailjs/browser";
import { PaperPlaneRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { type FormEvent, type ReactNode, useState } from "react";
import { z } from "zod";
import type { Dictionary } from "@/lib/dictionaries";

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

const MAX_COMMENTARY_LENGTH = 3000;
const withoutDigits = /^\D*$/;

type Labels = Dictionary["contact"]["form"];
type FieldName = "email" | "lastname" | "firstname" | "commentary";
type FieldErrors = Partial<Record<FieldName, string[]>>;

const createSchema = (labels: Labels) =>
  z.object({
    email: z.email({ error: labels.invalidEmail }),
    lastname: z.string().regex(withoutDigits, { error: labels.invalidLastname }),
    firstname: z.string().regex(withoutDigits, { error: labels.invalidFirstname }),
    commentary: z
      .string()
      .min(10, { error: labels.commentaryTooShort })
      .max(MAX_COMMENTARY_LENGTH, { error: labels.commentaryTooLong }),
  });

const inputClassName =
  "border-b-2 border-darkBrown bg-bgColorLight outline-hidden font-medium dark:bg-bgColorDark dark:border-lightYellow";

function Field({
  name,
  label,
  error,
  children,
}: {
  name: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col relative">
      <label
        htmlFor={name}
        className="font-medium text-darkBrown dark:text-lightYellow"
      >
        {label}
      </label>
      {children}
      {error && (
        <span
          id={`${name}-error`}
          className="my-3 text-lightBrown dark:text-darkYellow"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default function ContactForm({ labels }: { labels: Labels }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [commentaryLength, setCommentaryLength] = useState(0);
  const [endingMessage, setEndingMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const result = createSchema(labels).safeParse(
      Object.fromEntries(new FormData(form))
    );
    setEndingMessage("");
    setErrors(result.success ? {} : z.flattenError(result.error).fieldErrors);
    if (!result.success) return;

    setIsSending(true);
    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Variables d'environnement EmailJS manquantes");
      }
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setCommentaryLength(0);
      setEndingMessage(labels.success);
      window.scrollBy({ top: 250, behavior: "smooth" });
    } catch (error) {
      console.error("Échec de l'envoi du formulaire :", error);
      setEndingMessage(labels.failure);
    } finally {
      setIsSending(false);
    }
  };

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <motion.form
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="min-h-screen flex flex-col items-center"
      onSubmit={sendEmail}
      noValidate
    >
      <div className="flex flex-col gap-10 w-[302px] sm:w-[404px] md:w-[431px] lg:w-[600px]">
        <Field name="email" label={`${labels.email} *`} error={errors.email?.[0]}>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            className={`${inputClassName} h-12`}
          />
        </Field>
        <Field name="lastname" label={labels.lastname} error={errors.lastname?.[0]}>
          <input
            {...fieldProps("lastname")}
            type="text"
            autoComplete="family-name"
            className={`${inputClassName} h-12`}
          />
        </Field>
        <Field name="firstname" label={labels.firstname} error={errors.firstname?.[0]}>
          <input
            {...fieldProps("firstname")}
            type="text"
            autoComplete="given-name"
            className={`${inputClassName} h-12`}
          />
        </Field>
        <Field
          name="commentary"
          label={`${labels.commentary} *`}
          error={errors.commentary?.[0]}
        >
          <textarea
            {...fieldProps("commentary")}
            maxLength={MAX_COMMENTARY_LENGTH}
            onChange={(event) => setCommentaryLength(event.target.value.length)}
            className={`${inputClassName} h-60 max-h-96 min-h-20 py-3`}
          />
          <p className="absolute -bottom-7 right-0 text-sm font-light text-darkBrown dark:text-lightYellow">
            {commentaryLength} / {MAX_COMMENTARY_LENGTH}
          </p>
        </Field>
      </div>
      <div className="flex w-[302px] sm:w-[404px] md:w-[431px] lg:w-[600px] justify-end mt-12">
        <button
          type="submit"
          aria-label={labels.send}
          disabled={isSending}
          className="bg-darkBrown dark:bg-darkYellow text-white px-6 py-2 rounded-lg hover:opacity-80 transition-all hover:scale-95 disabled:opacity-50"
        >
          <PaperPlaneRight size={24} />
        </button>
      </div>
      <p
        role="status"
        className="mt-16 text-center px-8 text-lg text-lightBrown md:mt-24 md:mb-12 lg:mt-32 lg:mb-24 dark:text-lightYellow"
      >
        {endingMessage}
      </p>
    </motion.form>
  );
}
