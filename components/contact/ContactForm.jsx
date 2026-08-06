"use client";

import { useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const { t } = useLocale();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Tell us a bit more (10+ characters)";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sharp border border-good/30 bg-good/5 p-6 flex items-start gap-3">
        <CheckCircle2 size={18} className="text-good shrink-0 mt-0.5" />
        <p className="text-sm text-ink dark:text-ink-light">{t("contact.formSuccess")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label={t("contact.formName")}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
        />
        <Input
          label={t("contact.formEmail")}
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          error={errors.email}
        />
      </div>
      <Input
        label={t("contact.formSubject")}
        value={form.subject}
        onChange={(e) => update("subject", e.target.value)}
      />
      <Textarea
        label={t("contact.formMessage")}
        rows={5}
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        error={errors.message}
      />

      {status === "error" && <p className="text-sm text-bad">{t("contact.formError")}</p>}

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? t("contact.formSubmitting") : t("contact.formSubmit")}
      </Button>
    </form>
  );
}
