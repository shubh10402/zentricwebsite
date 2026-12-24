"use client";

import { useId, useRef, useState } from "react";
import { Check, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import SectionHead from "@/components/ui/SectionHead";
import { SITE } from "@/lib/site";

const NEEDS = ["Website", "Mobile app", "Online store", "SEO", "Google and social ads", "Maintenance"];
const STARTS = ["New project", "Redesign or improve", "Take over an existing site or app"];
const WHENS = ["As soon as possible", "In 1 to 3 months", "Flexible"];

type Props = { headingId: string; title: string; lede: string };

/** Same Formspree inbox the old contact form used. */
const FORM_ENDPOINT = "https://formspree.io/f/mbdqndwk";

const HINT_EMPTY = "Pick at least one service to build your brief.";
const HINT_CONTACT = "Add an email or phone number so we can reply, or send it on WhatsApp.";
const HINT_READY = "Send it to us here, or continue on WhatsApp.";
const MSG_SENT = "Thanks. We got your brief and will reply within 24 hours.";
const MSG_FAILED = "Could not send just now. Try again, or send it on WhatsApp.";
/** A send that hasn't answered by then counts as failed. */
const SEND_TIMEOUT = 15_000;

type SendState = "idle" | "sending" | "sent" | "failed";

/** Stricter than type=email (which accepts "name@gmail"); Formspree rejects addresses without a domain dot. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * A few taps become a written brief. "Send details" posts it to our inbox
 * (Formspree); WhatsApp opens a chat with the text filled in. While a send
 * is out the fields are locked; it gives up after 15 seconds.
 */
export default function ProjectPlanner({ headingId, title, lede }: Props) {
  const uid = useId();
  const firstChip = useRef<HTMLInputElement>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [start, setStart] = useState("");
  const [when, setWhen] = useState("");
  const [name, setName] = useState("");
  const [biz, setBiz] = useState("");
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sendState, setSendState] = useState<SendState>("idle");
  const [emailError, setEmailError] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  // Spam trap: people never see or reach it; bots that fill every field do, and Formspree drops those.
  const trapRef = useRef<HTMLInputElement>(null);
  // Each send gets a number; a result for an older send is ignored.
  const sendId = useRef(0);
  const sending = sendState === "sending";

  const n = name.trim();
  const b = biz.trim();
  const t = notes.trim();
  const em = email.trim();
  const ph = phone.trim();
  const replyTo = [em, ph].filter(Boolean).join(", ");
  const ready = needs.length > 0;
  const canSend = ready && replyTo !== "" && sendState !== "sending" && sendState !== "sent";

  const message = [
    "Hi Zentric Technologies, here is my project brief.",
    "",
    `From: ${n || "-"}${b ? ` (${b})` : ""}`,
    `Reply to: ${replyTo || "-"}`,
    `Needs: ${needs.join(", ") || "-"}`,
    `Starting point: ${start || "-"}`,
    `Launch: ${when || "-"}`,
    `Notes: ${t || "-"}`,
  ].join("\n");
  const href = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  /** Any edit clears the last send message (a sent brief can be sent again once changed). */
  const edited = () => {
    setSendState((s) => (s === "sending" ? s : "idle"));
  };

  const toggleNeed = (v: string, checked: boolean) => {
    edited();
    setNeeds((prev) => (checked ? NEEDS.filter((x) => x === v || prev.includes(x)) : prev.filter((x) => x !== v)));
  };

  const send = async () => {
    if (!canSend) {
      if (!ready) firstChip.current?.focus();
      else if (!replyTo) emailRef.current?.focus();
      return;
    }
    if (em && !EMAIL_RE.test(em)) {
      setEmailError(true);
      emailRef.current?.focus();
      return;
    }
    setSendState("sending");
    const id = ++sendId.current;
    const data: Record<string, string> = {
      _gotcha: trapRef.current?.value ?? "",
      _subject: `Project brief from ${n || "the website"}`,
      name: n,
      business: b,
      needs: needs.join(", "),
      starting_point: start,
      launch: when,
      notes: t,
      message,
    };
    // Formspree treats "email" as the reply-to address, so only send it when given.
    if (em) data.email = em;
    if (ph) data.phone = ph;
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), SEND_TIMEOUT);
    let ok = false;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
        signal: abort.signal,
      });
      ok = res.ok;
    } catch {
      ok = false;
    } finally {
      window.clearTimeout(timer);
    }
    if (id === sendId.current) setSendState(ok ? "sent" : "failed");
  };

  const rows: { label: string; value: string; empty: string }[] = [
    {
      label: "From",
      value: n ? `${n}${b ? `, ${b}` : ""}` : "",
      empty: "Your name",
    },
    { label: "Reply to", value: replyTo, empty: "Email or phone" },
    {
      label: "Needs",
      value: needs.join(", "),
      empty: "Pick at least one service",
    },
    { label: "Starting point", value: start, empty: "Not chosen yet" },
    { label: "Launch", value: when, empty: "Not chosen yet" },
    { label: "Notes", value: t, empty: "None" },
  ];

  const radio = (group: string, values: string[], value: string, set: (v: string) => void) =>
    values.map((v) => (
      <label key={v} className="opt">
        <input
          type="radio"
          name={`${uid}-${group}`}
          value={v}
          checked={value === v}
          onChange={() => {
            edited();
            set(v);
          }}
        />
        <span>{v}</span>
      </label>
    ));

  return (
    <div>
      <SectionHead id={headingId} title={title} lede={lede} flush />
      <div className="plan-g">
        <form noValidate onSubmit={(e) => e.preventDefault()}>
          {/* Locks every field while a send is out, so the brief can't change under it. */}
          <fieldset className="plan-lock" disabled={sending}>
            <input
              ref={trapRef}
              type="text"
              name="_gotcha"
              className="trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              defaultValue=""
            />
            <fieldset>
              <legend>
                What do you need? <small>Pick one or more</small>
              </legend>
              <div className="opts">
                {NEEDS.map((v, i) => (
                  <label key={v} className="opt">
                    <input
                      ref={i === 0 ? firstChip : undefined}
                      type="checkbox"
                      name={`${uid}-need`}
                      value={v}
                      checked={needs.includes(v)}
                      onChange={(e) => toggleNeed(v, e.target.checked)}
                    />
                    <span>{v}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Where are you starting from?</legend>
              <div className="opts">{radio("start", STARTS, start, setStart)}</div>
            </fieldset>
            <fieldset>
              <legend>When do you want to launch?</legend>
              <div className="opts">{radio("when", WHENS, when, setWhen)}</div>
            </fieldset>
            <div className="two">
              <div className="field">
                <label htmlFor={`${uid}-name`}>Your name</label>
                <input
                  id={`${uid}-name`}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    edited();
                    setName(e.target.value);
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor={`${uid}-biz`}>
                  Business name <small>(optional)</small>
                </label>
                <input
                  id={`${uid}-biz`}
                  autoComplete="organization"
                  value={biz}
                  onChange={(e) => {
                    edited();
                    setBiz(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="two mt-4">
              <div className="field">
                <label htmlFor={`${uid}-email`}>Email</label>
                <input
                  ref={emailRef}
                  id={`${uid}-email`}
                  type="email"
                  autoComplete="email"
                  value={email}
                  aria-invalid={emailError || undefined}
                  aria-describedby={emailError ? `${uid}-email-err` : undefined}
                  onChange={(e) => {
                    edited();
                    setEmailError(false);
                    setEmail(e.target.value);
                  }}
                />
                {emailError && (
                  <p id={`${uid}-email-err`} className="field-err">
                    Check the email address, for example name@company.com.
                  </p>
                )}
              </div>
              <div className="field">
                <label htmlFor={`${uid}-phone`}>Phone or WhatsApp number</label>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    edited();
                    setPhone(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="field mt-4">
              <label htmlFor={`${uid}-notes`}>
                Anything else we should know? <small>(optional)</small>
              </label>
              <textarea
                id={`${uid}-notes`}
                value={notes}
                onChange={(e) => {
                  edited();
                  setNotes(e.target.value);
                }}
              />
            </div>
          </fieldset>
        </form>

        <aside className="brief" aria-label="Your project brief">
          <div className="brief-h">
            <strong>Your brief</strong>
            <span className="zt" aria-hidden="true" />
          </div>
          <dl>
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                {/* A new key on change remounts the value, which replays the flash. */}
                <dd key={r.value} className={r.value ? "flash" : "empty"}>
                  {r.value || r.empty}
                </dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="btn btn-p"
            aria-disabled={!canSend}
            aria-busy={sendState === "sending"}
            onClick={send}
          >
            {sendState === "sent" ? <Check aria-hidden="true" /> : <Send aria-hidden="true" />}
            {sendState === "sending" ? "Sending" : sendState === "sent" ? "Sent" : "Send details"}
          </button>
          <a
            className="btn btn-s"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!ready}
            onClick={(e) => {
              if (!ready) {
                e.preventDefault();
                firstChip.current?.focus();
              }
            }}
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Send brief on WhatsApp
          </a>
          <p className={`hint${sendState === "sent" ? " ok" : sendState === "failed" ? " err" : ""}`} role="status">
            {sendState === "sent"
              ? MSG_SENT
              : sendState === "failed"
                ? MSG_FAILED
                : !ready
                  ? HINT_EMPTY
                  : !replyTo
                    ? HINT_CONTACT
                    : HINT_READY}
          </p>
        </aside>
      </div>
    </div>
  );
}
