"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Menu, X } from "lucide-react";
import { accessLink, email } from "./contact";

export function Access({
  app,
  variant = "primary",
}: {
  app: string | null;
  variant?: "primary" | "nav" | "light" | "outline";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [copy, setCopy] = useState("Copy address");
  const Arrow = variant === "nav" ? ArrowUpRight : ArrowRight;

  if (app) return (
    <a href={app + "/?entry=start"} className={"btn btn-" + variant}>
      Plan my trip <Arrow size={variant === "nav" ? 17 : 19} aria-hidden />
    </a>
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("Address copied");
    } catch {
      setCopy("Select the address above to copy it");
    }
  }

  return (
    <>
      <button
        className={"btn btn-" + variant}
        aria-haspopup="dialog"
        onClick={() => {
          setCopy("Copy address");
          ref.current?.showModal();
        }}
      >
        Get early access <Arrow size={variant === "nav" ? 17 : 19} aria-hidden />
      </button>
      <dialog
        className="access"
        ref={ref}
        aria-labelledby={id}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="access-body">
          <button aria-label="Close" className="close" onClick={() => ref.current?.close()}>
            <X />
          </button>
          <span className="kicker">
            <Mail size={17} aria-hidden /> Early access
          </span>
          <h2 id={id}>Be first in line.</h2>
          <p>
            Gateleaf is in preview. Send us a short email and we’ll let you know when it’s ready to try.
          </p>
          <a href={accessLink} className="btn btn-primary">
            Open email draft <ArrowUpRight size={18} aria-hidden />
          </a>
          <div className="copy-area">
            <span>{email}</span>
            <button onClick={copyEmail} className="text-link">
              {copy === "Address copied" ? <Check size={16} /> : <Copy size={16} />}
              <span aria-live="polite">{copy}</span>
            </button>
          </div>
          <small>Please leave passports and other personal documents out of your email.</small>
        </div>
      </dialog>
    </>
  );
}

// `base` is "" on the home page and "/" elsewhere, so section links still work.
export function Navigation({ app, base = "" }: { app: string | null; base?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="menu"
        className="mobile-toggle"
        ref={toggle}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div id="menu" className={open ? "menu expanded" : "menu"} onClick={() => setOpen(false)}>
        <a href={base + "#how"}>How it works</a>
        <a href={base + "#groups"}>For groups</a>
        <a href={base + "#pricing"}>Pricing</a>
        <a href={base + "#faq"}>FAQ</a>
        {app && <a href={app + "/?entry=signin"}>Sign in</a>}
      </div>
    </nav>
  );
}
