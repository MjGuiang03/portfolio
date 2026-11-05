"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mjgnbgdp", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(
          data?.errors?.map((err: { message: string }) => err.message).join(", ") ||
            "Failed to send your message. Please try again or email directly."
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again or email directly.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28 border-t border-border-divider scroll-mt-24 sm:scroll-mt-28">
      {/* Consistent Section Header Pattern */}
      <div className="mb-10 sm:mb-12">
        <p className="label-mono text-xs text-text-secondary mb-2">06 — CONTACT</p>
        <h2 className="section-title text-text-primary mb-3">
          LET&apos;S WORK ON SOMETHING COOL.
        </h2>
        <p className="section-subhead max-w-[70ch]">
          I&apos;m always open to new opportunities, collaborations, or even just a good conversation about tech. Drop me a message and I&apos;ll get back to you as soon as I can!
        </p>
      </div>

      {/* Main Content: Contact info first on mobile, then form card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Contact info & details */}
        <div className="lg:col-span-5 flex flex-col justify-between order-1">
          <div>
            <h3 className="card-title text-text-primary mb-4">
              DIRECT REACH
            </h3>
            <p className="desc-text max-w-[65ch] mb-6 sm:mb-8 text-sm">
              Whether you have an upcoming project, an internship/job role, or an inquiry, feel free to reach out directly through any of these platforms:
            </p>

            {/* Large tappable contact cards with min 48px target */}
            <div className="space-y-3.5">
              <a
                href="mailto:marcjoefreal@gmail.com"
                className="flex items-center gap-3.5 p-4 border border-border-card hover:border-text-primary bg-foreground/[0.02] transition-colors group min-h-[52px]"
              >
                <div className="p-2 border border-border-card group-hover:border-text-primary shrink-0">
                  <Mail className="w-4 h-4 text-text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="label-mono text-[11px] text-text-secondary block">EMAIL</span>
                  <span className="font-sans font-normal text-sm text-text-primary truncate block">
                    marcjoefreal@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://github.com/MjGuiang03"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 border border-border-card hover:border-text-primary bg-foreground/[0.02] transition-colors group min-h-[52px]"
              >
                <div className="p-2 border border-border-card group-hover:border-text-primary shrink-0">
                  <FaGithub className="w-4 h-4 text-text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="label-mono text-[11px] text-text-secondary block">GITHUB</span>
                  <span className="font-sans font-normal text-sm text-text-primary truncate block">
                    github.com/MjGuiang03
                  </span>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/marc-joefreal-guiang"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 border border-border-card hover:border-text-primary bg-foreground/[0.02] transition-colors group min-h-[52px]"
              >
                <div className="p-2 border border-border-card group-hover:border-text-primary shrink-0">
                  <FaLinkedin className="w-4 h-4 text-text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="label-mono text-[11px] text-text-secondary block">LINKEDIN</span>
                  <span className="font-sans font-normal text-sm text-text-primary truncate block">
                    linkedin.com/in/marc-joefreal-guiang
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Send a message form card with spinning RGB light border */}
        <div className="lg:col-span-7 order-2">
          <div className="rgb-spinning-border">
            <div className="rgb-inner p-5 sm:p-7 lg:p-8">
              <h3 className="card-title text-text-primary mb-3">
                SEND A MESSAGE
              </h3>
              <p className="desc-text max-w-[65ch] mb-6 text-sm">
                Send me a direct note and I&apos;ll reply to your email promptly.
              </p>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 border border-emerald-600/50 bg-emerald-500/10 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-lg text-text-primary mb-1">MESSAGE SENT SUCCESSFULLY!</h4>
                  <p className="desc-text text-xs">
                    Thank you for reaching out. I have received your message and will get back to you as soon as possible.
                  </p>
                </div>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 border border-red-600/50 bg-red-500/10 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-700 dark:text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-lg text-text-primary mb-1">ERROR SENDING MESSAGE</h4>
                  <p className="desc-text text-xs">
                    {errorMessage || "Something went wrong. Please try again or email directly."}
                  </p>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

              <div className="space-y-1.5">
                <label className="label-mono text-xs text-text-secondary block">
                  NAME
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your full name"
                  className="font-sans font-normal w-full px-4 py-3 bg-background border border-border-card text-text-primary placeholder:text-text-secondary/70 text-base focus:outline-none focus:border-text-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="label-mono text-xs text-text-secondary block">
                  EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  autoComplete="email"
                  placeholder="your.email@example.com"
                  className="font-sans font-normal w-full px-4 py-3 bg-background border border-border-card text-text-primary placeholder:text-text-secondary/70 text-base focus:outline-none focus:border-text-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="label-mono text-xs text-text-secondary block">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="What would you like to discuss?"
                  className="font-sans font-normal w-full px-4 py-3 bg-background border border-border-card text-text-primary placeholder:text-text-secondary/70 text-base focus:outline-none focus:border-text-primary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-outline w-full py-4 text-xs gap-2 mt-3 disabled:opacity-50 cursor-pointer"
              >
                <span>{status === "submitting" ? "SENDING..." : "SEND MESSAGE →"}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
