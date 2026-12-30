"use client";
import { useState, useRef, type ReactNode, type FormEvent } from "react";
import {
  Check,
  Copy,
  Info,
  Mail,
  MailCheck,
  MapPin,
  X,
  LoaderCircle,
  MessageCircle,
} from "lucide-react";
import { email } from "./content";
type Notice = {
  heading: string;
  detail: string;
  fallback?: string;
  success?: boolean;
};
export default function Contact({ social }: { social: ReactNode }) {
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState<Notice | null>(null),
    [copied, setCopied] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    id = useRef("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      show({ heading: "Email address", detail: email });
    }
  }
  function show(n: Notice) {
    setNotice(n);
    dialog.current?.showModal();
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const fallback =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(data.subject) +
      "&body=" +
      encodeURIComponent(data.message + "\n\n" + data.name + "\n" + data.email);
    if (
      !data.name.trim() ||
      !data.subject.trim() ||
      data.message.trim().length < 10
    ) {
      show({
        heading: "Please check your message",
        detail:
          "Add your name and subject, then write at least 10 characters in your message.",
      });
      return;
    }
    setBusy(true);
    try {
      id.current ||= crypto.randomUUID();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, id: id.current }),
        signal: AbortSignal.timeout(18000),
      });
      const body = (await res.json()) as { status: string };
      if (res.ok && ["accepted", "received"].includes(body.status)) {
        form.reset();
        id.current = "";
        if (body.status === "accepted")
          show({
            heading: "Thanks for reaching out!",
            detail:
              "Your message was submitted for email delivery. I’ll reply to the address you provided.",
            success: true,
          });
        else
          show({
            heading: "Message received",
            detail:
              "Your message is saved in my portfolio inbox. Email delivery is unconfirmed. You can also send a copy using your email app.",
            fallback,
            success: true,
          });
      } else if (res.status === 429)
        show({
          heading: "Please try again later",
          detail:
            "You’ve reached the message limit. You can email me directly instead.",
          fallback,
        });
      else if (res.status === 400)
        show({
          heading: "Check your details",
          detail: "Enter a valid email address and complete all the fields.",
          fallback,
        });
      else throw new Error();
    } catch {
      show({
        heading: "Couldn’t confirm submission",
        detail:
          "Your text is still here. You can retry or open your email app with this message filled in.",
        fallback,
      });
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="contact" className="section contact band">
      <div className="wrap contact-inner">
        <div className="contact-copy">
          <div className="eyebrow">Contact me</div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>
            Hiring a Python developer or thinking about a project? Tell me what
            you’re building.
          </p>
          <div className="contact-email">
            <Mail size={20} />
            <a href={"mailto:" + email}>{email}</a>
            <button
              className="bare copy"
              onClick={copy}
              aria-label={copied ? "Email copied" : "Copy email address"}
              title="Copy email address"
            >
              {copied ? <Check size={18} /> : <Copy size={17} />}
            </button>
            <span aria-live="polite" className="small">
              {copied ? "Copied" : ""}
            </span>
          </div>
          <span className="geo">
            <MapPin size={20} />
            Kakinada, Andhra Pradesh, India
          </span>
          {social}
        </div>
        <form
          onSubmit={submit}
          className="message"
          onInput={() => {
            id.current = "";
          }}
        >
          <div>
            <label>
              Your name
              <input
                required
                autoComplete="name"
                disabled={busy}
                name="name"
                maxLength={90}
                placeholder="Full name"
              />
            </label>
            <label>
              Email address
              <input
                required
                disabled={busy}
                type="email"
                autoComplete="email"
                name="email"
                maxLength={200}
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label>
            Subject
            <input
              required
              disabled={busy}
              name="subject"
              maxLength={140}
              placeholder="What’s on your mind?"
            />
          </label>
          <label>
            Message
            <textarea
              required
              disabled={busy}
              name="message"
              minLength={10}
              maxLength={3500}
              rows={5}
              placeholder="Write your message here…"
            />
          </label>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            aria-hidden="true"
            hidden
            autoComplete="off"
          />
          <button className="button primary" disabled={busy} type="submit">
            {busy ? (
              <LoaderCircle className="spinner" size={19} />
            ) : (
              <MessageCircle size={19} />
            )}
            {busy ? "Sending…" : "Send message"}
          </button>
          <small>
            This form uses FormSubmit. You can also email me directly.
          </small>
        </form>
      </div>
      <dialog
        className="popup"
        ref={dialog}
        aria-labelledby="confirmation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            autoFocus
            className="dismiss bare"
            aria-label="Close notification"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <span className="big-icon">
            {notice?.success ? <MailCheck /> : <Info />}
          </span>
          <h3 id="confirmation">{notice?.heading}</h3>
          <p>{notice?.detail}</p>
          <div className="case-actions">
            {notice?.fallback && (
              <a href={notice.fallback} className="button primary">
                <Mail size={17} />
                Open email app
              </a>
            )}
            <button
              className={"button " + (notice?.fallback ? "outline" : "primary")}
              onClick={() => dialog.current?.close()}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
