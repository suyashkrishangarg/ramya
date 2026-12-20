"use client";

import { useEffect, useRef, useState } from "react";

type Status =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; position: number; alreadyRegistered: boolean }
  | { state: "error"; message: string };

/** the early access list form (chat beta invites, Ramya Flow), in the kit's field and button (public/assets/system.css, Forms) */
export function WaitlistCapsule() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [count, setCount] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/waitlist")
      .then((r) => r.json())
      .then((d) => {
        if (alive && d?.ok && typeof d.count === "number") setCount(d.count);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status.state === "loading") return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ state: "error", message: "Enter an email address like name@domain.com." });
      return;
    }
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: honeypot.current?.value ?? "" }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ state: "error", message: data.error ?? "Something went wrong. Try again." });
        return;
      }
      setStatus({
        state: "success",
        position: data.position,
        alreadyRegistered: data.alreadyRegistered,
      });
      if (typeof data.count === "number") setCount(data.count);
    } catch {
      setStatus({ state: "error", message: "The network dropped. Try again." });
    }
  }

  if (status.state === "success") {
    return (
      <div className="waitlist-done" role="status">
        <p className="t-label">{status.alreadyRegistered ? "Already on the list" : "You are on the list"}</p>
        <p className="waitlist-done__pos">#{String(status.position).padStart(5, "0")}</p>
        <p className="t-small muted">We will email you when your chat beta invite is ready. Your place is kept.</p>
      </div>
    );
  }

  const invalid = status.state === "error";
  return (
    <form className="waitlist" onSubmit={submit} noValidate>
      <div className="field waitlist__field">
        <label htmlFor="wl-email">Email address</label>
        <input
          id="wl-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.state === "error") setStatus({ state: "idle" });
          }}
          placeholder="name@domain.com"
          aria-invalid={invalid || undefined}
          aria-describedby="wl-error wl-note"
        />
        <p className="field__error" id="wl-error" hidden={!invalid}>
          {invalid ? status.message : ""}
        </p>
      </div>
      {/* honeypot: people never see or fill this */}
      <input
        ref={honeypot}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="waitlist__trap"
      />
      <button className="btn btn--primary" type="submit" disabled={status.state === "loading"}>
        {status.state === "loading" ? "Joining…" : "Join the list"}
      </button>
      <p className="t-small muted waitlist__note" id="wl-note">
        {count ? `${count.toLocaleString("en-US")} people already on the list. ` : ""}No spam, free during the beta.
      </p>
    </form>
  );
}
