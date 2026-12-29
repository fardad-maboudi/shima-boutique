import { useState, type FormEvent } from "react";
import { subscribeNewsletter } from "@/lib/store";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const dark = tone === "dark";

  function submit(event: FormEvent) {
    event.preventDefault();
    const res = subscribeNewsletter(email);
    if (res.ok) {
      setState("done");
      setMessage(res.message);
      setEmail("");
    } else {
      setState("error");
      setMessage(res.message);
    }
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div
        className={`flex items-center gap-3 border-b pb-3 ${
          dark ? "border-bone/30" : "border-ink/25"
        }`}
      >
        <input
          type="email"
          dir="ltr"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") {
              setState("idle");
              setMessage("");
            }
          }}
          placeholder="name@domain.com"
          className={`w-full bg-transparent text-sm outline-none placeholder:text-current/40 ${
            dark ? "text-bone placeholder:text-bone/35" : "text-ink placeholder:text-ink/35"
          }`}
          aria-label="رایانامه"
        />
        <button
          type="submit"
          className={`shrink-0 cursor-pointer text-[13px] font-medium transition-opacity hover:opacity-60 ${
            dark ? "text-bronze-2" : "text-bronze"
          }`}
        >
          عضویت
        </button>
      </div>
      {message ? (
        <p
          className={`mt-3 text-xs ${
            state === "error" ? "text-red-500" : dark ? "text-bronze-2" : "text-bronze"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
