import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterLocationBar from "@/components/FooterLocationBar";
import { Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/utils/apiUrl";
import { executeRecaptcha, isRecaptchaConfigured, loadRecaptchaScript } from "@/utils/recaptcha";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [recaptchaEnabled, setRecaptchaEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    isRecaptchaConfigured().then((enabled) => {
      if (cancelled) return;
      console.log("reCAPTCHA configured:", enabled);
      setRecaptchaEnabled(enabled);
      if (enabled) {
        loadRecaptchaScript().then(() => {
          if (!cancelled && window.grecaptcha) {
            window.grecaptcha.ready(() => {
              if (cancelled) return;
              const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
              console.log("Rendering reCAPTCHA widget with key:", siteKey);
              try {
                window.grecaptcha.render('recaptcha-widget', {
                  sitekey: siteKey
                });
              } catch (err) {
                console.error("Failed to render widget:", err);
              }
            });
          }
        }).catch((err) => console.error("Failed to load reCAPTCHA:", err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError("");

    try {
      let recaptchaToken = null;
      const captchaOn = await isRecaptchaConfigured();
      if (captchaOn) {
        try {
          recaptchaToken = await executeRecaptcha("contact");
        } catch {
          throw new Error(
            "Could not load spam protection (reCAPTCHA). Disable ad blockers for this site and try again."
          );
        }
        if (!recaptchaToken) {
          throw new Error(
            "Could not get spam protection token. Disable ad blockers for this site and try again."
          );
        }
      }

      const res = await fetch(apiUrl("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken }),
      });

      let data;
      const text = await res.text();
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(
          res.status === 404
            ? "Contact service not found. Use a Web Service on Render that runs the Node server (not Static Site only), or set VITE_API_URL to your API URL."
            : "Server returned an invalid response. Check deploy logs."
        );
      }

      if (!res.ok) {
        if (data?.error === "Missing captcha token") {
          throw new Error(
            captchaOn
              ? "Spam protection did not send a token. Disable ad blockers (e.g. Ghostery, uBlock) for this site and try again."
              : "Contact form is misconfigured: set RECAPTCHA_SITE_KEY or VITE_RECAPTCHA_SITE_KEY in Render (same key pair as RECAPTCHA_SECRET_KEY), then redeploy."
          );
        }
        const detail = data?.detail ? ` ${String(data.detail).slice(0, 200)}` : "";
        throw new Error((data?.error || "Send failed") + detail);
      }

      setSubmitted(true);
      setForm({ name: "", email: "", address: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setSendError(err?.message || "Could not send message. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Map Section - Full width, matches Viggo proportions */}
      <div className="w-full pt-[120px]">
        <iframe
          title="Wells Petroleum Location"
          src="https://www.google.com/maps?q=East+Legon,+Accra,+Ghana&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" className="mt-16 mb-6" />
        
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-slate-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('/images/wells/view-tank-container-water-storage-1.jpg')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
              Contact Us
            </span>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Let's Start a Conversation
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed">
              Have questions about our petroleum products, bulk fuel supply, or engineering services? We're here to help you find the perfect solution for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Email Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">Email Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Get in touch via email for detailed inquiries</p>
              <a href="mailto:info@wellspetroleumandengineering.com" className="text-primary font-semibold hover:underline text-sm">
                info@wellspetroleumandengineering.com
              </a>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <Phone className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">Call Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Speak directly with our team</p>
              <span className="text-foreground font-semibold text-sm">+233 XXX XXX XXX</span>
            </div>

            {/* FAQ Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 group">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <Send className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">FAQs</h3>
              <p className="text-muted-foreground text-sm mb-4">Find quick answers to common questions</p>
              <a href="/Faqs" className="text-primary font-semibold hover:underline text-sm">
                View FAQs →
              </a>
            </div>
          </div>

          {/* Form Section */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 p-8 lg:p-12">
              <div className="text-center mb-10">
                <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Send Us a Message</h2>
                <p className="text-muted-foreground text-sm">Fill out the form below and we'll get back to you within 24 hours</p>
              </div>

              {submitted ? (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-10 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-green-800 mb-3">Message Sent Successfully!</h3>
                  <p className="text-green-700 text-base mb-6">Thank you for reaching out. Our team will respond within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {sendError ? (
                    <div
                      role="alert"
                      className="rounded-xl border-2 border-destructive/50 bg-destructive/10 px-6 py-4 text-sm text-destructive">
                      {sendError}
                    </div>
                  ) : null}

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Full Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+233 XXX XXX XXX"
                        className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Address</label>
                      <input
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Your address"
                        className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Subject *</label>
                    <input
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="How can we help you?"
                      className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Message *</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us more about your inquiry..."
                      className="w-full px-5 py-4 border-2 border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50 resize-none transition-all"
                    />
                  </div>

                  {recaptchaEnabled && (
                    <div className="flex flex-col items-center gap-4">
                      <div id="recaptcha-widget" className="transform scale-90 origin-left" />
                      <p className="text-xs text-muted-foreground leading-relaxed text-center">
                        This site is protected by reCAPTCHA and the Google{" "}
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-foreground">
                          Privacy Policy
                        </a>{" "}
                        and{" "}
                        <a
                          href="https://policies.google.com/terms"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-foreground">
                          Terms of Service
                        </a>{" "}
                        apply.
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white px-8 py-4 rounded-xl font-semibold text-base shadow-lg shadow-primary/30 transition-all"
                    disabled={sending}>
                    {sending ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send Message
                        <Send className="w-5 h-5" />
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <FooterLocationBar />

      <Footer />
    </div>);

}