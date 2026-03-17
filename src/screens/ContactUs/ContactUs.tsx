import { useState } from "react";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Types ────────────────────────────────────────────────────────────────────
type FormState = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
    privacy: boolean;
};

type Status = "idle" | "loading" | "success" | "error";

const INITIAL_FORM: FormState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    privacy: false,
};

// ─── Input / Textarea base styles ─────────────────────────────────────────────
const inputCls =
    "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 h-12 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all [font-family:'Poppins',Helvetica]";
const textareaCls =
    "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all [font-family:'Poppins',Helvetica] resize-none min-h-[150px]";

// ─── Component ────────────────────────────────────────────────────────────────
export const ContactUs = () => {
    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [status, setStatus] = useState<Status>("idle");
    const [errorMsg, setErrorMsg] = useState("");

    // ── Validation ────────────────────────────────────────────────────────────
    const validate = (): boolean => {
        const newErrors: typeof errors = {};
        if (!form.firstName.trim()) newErrors.firstName = "First name is required.";
        if (!form.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Please enter a valid email.";
        }
        if (!form.message.trim()) newErrors.message = "Message is required.";
        if (!form.privacy) newErrors.privacy = "Please accept the privacy policy.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ── Submit ────────────────────────────────────────────────────────────────
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("loading");
        setErrorMsg("");

        try {
            const res = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    firstName: form.firstName.trim(),
                    lastName: form.lastName.trim(),
                    email: form.email.trim(),
                    phone: form.phone.trim(),
                    message: form.message.trim(),
                }),
            });

            if (res.ok) {
                setStatus("success");
                setForm(INITIAL_FORM);
                setErrors({});
            } else {
                const data = await res.json().catch(() => ({}));
                setErrorMsg(data.error ?? "Something went wrong. Please try again.");
                setStatus("error");
            }
        } catch {
            setErrorMsg("Network error. Please check your connection and try again.");
            setStatus("error");
        }
    };

    const set = (field: keyof FormState) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm((p) => ({ ...p, [field]: e.target.value }));
        if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
    };

    return (
        <main className="overflow-x-hidden">
            {/* ── Header ────────────────────────────────────────────────────── */}
            <section className="relative h-[300px] flex items-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
                    <div className="w-[800px] h-[800px] bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 blur-[100px] rounded-full absolute" />
                </div>
                <div className="relative z-10 w-full px-8 lg:px-16 xl:px-24 2xl:px-32 flex flex-col md:flex-row justify-between items-center h-full">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="[font-family:'Poppins',Helvetica] text-white text-4xl md:text-5xl font-bold tracking-wide"
                    >
                        Contact Us
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sm font-semibold tracking-wider mt-4 md:mt-0"
                    >
                        <a href="/" className="[font-family:'Poppins',Helvetica] text-white hover:text-[#00d4ff] cursor-pointer uppercase transition-colors">Home</a>
                        <span className="text-[#00d4ff]">▶</span>
                        <span className="[font-family:'Poppins',Helvetica] text-white uppercase">Contact Us</span>
                    </motion.div>
                </div>
            </section>

            {/* ── Contact Form Section ──────────────────────────────────────── */}
            <section className="py-24 bg-gray-50 overflow-hidden">
                <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
                        {/* Left: Info */}
                        <div>
                            <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3 block [font-family:'Poppins',Helvetica]">
                                // Let's Connect
                            </span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-black text-slate-900 text-4xl lg:text-6xl tracking-tighter leading-tight mb-6">
                                Let's Start a <br /> Conversation
                            </h2>
                            <p className="text-slate-500 text-lg leading-relaxed mb-8 [font-family:'Poppins',Helvetica] font-medium max-w-lg">
                                SoFast Tech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value.
                            </p>

                            <div className="space-y-8 mt-12">
                                {[
                                    { icon: Phone, title: "Call Us", lines: ["+64 9 123 4567", "+94 713249222"] },
                                    { icon: Mail, title: "Email Us", lines: ["hello@sofasttech.com", "support@sofasttech.com"] },
                                    { icon: MapPin, title: "Visit Us", lines: ["Level 12, 123 Queen Street, Auckland CBD"] },
                                ].map(({ icon: Icon, title, lines }) => (
                                    <div key={title} className="flex items-start gap-6 group p-6 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-100 transition-all">
                                        <div className="flex-shrink-0 w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-700 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500 transition-colors shadow-sm">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#1a1f3a] text-lg mb-1 [font-family:'Poppins',Helvetica]">{title}</h4>
                                            {lines.map((l) => <p key={l} className="text-gray-500 [font-family:'Poppins',Helvetica]">{l}</p>)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="bg-white p-10 lg:p-12 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] rounded-[2rem] border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full" />

                            {/* ── Success state ── */}
                            <AnimatePresence mode="wait">
                                {status === "success" ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="relative z-10 flex flex-col items-center text-center py-10 gap-5"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
                                            <CheckCircle className="w-10 h-10 text-green-500" />
                                        </div>
                                        <h3 className="[font-family:'Poppins',Helvetica] font-extrabold text-slate-900 text-2xl">Message Sent!</h3>
                                        <p className="text-slate-500 [font-family:'Poppins',Helvetica] max-w-sm text-sm leading-relaxed">
                                            Thank you for reaching out. We've received your message and will get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setStatus("idle")}
                                            className="mt-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest [font-family:'Poppins',Helvetica] transition-colors"
                                        >
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    /* ── Form ── */
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        noValidate
                                        className="relative z-10 space-y-6"
                                    >
                                        {/* Name row */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">First Name *</Label>
                                                <input
                                                    className={`${inputCls} ${errors.firstName ? "border-red-400 focus:ring-red-400" : ""}`}
                                                    placeholder="John"
                                                    value={form.firstName}
                                                    onChange={set("firstName")}
                                                />
                                                {errors.firstName && <p className="text-red-500 text-xs [font-family:'Poppins',Helvetica]">{errors.firstName}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Last Name</Label>
                                                <input
                                                    className={inputCls}
                                                    placeholder="Doe"
                                                    value={form.lastName}
                                                    onChange={set("lastName")}
                                                />
                                            </div>
                                        </div>

                                        {/* Email / Phone row */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Email *</Label>
                                                <input
                                                    type="email"
                                                    className={`${inputCls} ${errors.email ? "border-red-400 focus:ring-red-400" : ""}`}
                                                    placeholder="john@example.com"
                                                    value={form.email}
                                                    onChange={set("email")}
                                                />
                                                {errors.email && <p className="text-red-500 text-xs [font-family:'Poppins',Helvetica]">{errors.email}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Phone</Label>
                                                <input
                                                    className={inputCls}
                                                    placeholder="+1 (555) 123-4567"
                                                    value={form.phone}
                                                    onChange={set("phone")}
                                                />
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div className="space-y-2">
                                            <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Message *</Label>
                                            <textarea
                                                className={`${textareaCls} ${errors.message ? "border-red-400 focus:ring-red-400" : ""}`}
                                                placeholder="Tell us about your project..."
                                                value={form.message}
                                                onChange={set("message")}
                                            />
                                            {errors.message && <p className="text-red-500 text-xs [font-family:'Poppins',Helvetica]">{errors.message}</p>}
                                        </div>

                                        {/* Privacy */}
                                        <div className="space-y-1">
                                            <div className="flex items-start gap-3">
                                                <Checkbox
                                                    id="privacy"
                                                    checked={form.privacy}
                                                    onCheckedChange={(checked) => {
                                                        setForm((p) => ({ ...p, privacy: !!checked }));
                                                        if (errors.privacy) setErrors((p) => ({ ...p, privacy: undefined }));
                                                    }}
                                                    className="mt-1 data-[state=checked]:bg-[#00d4ff] border-gray-300"
                                                />
                                                <Label htmlFor="privacy" className="text-gray-500 text-sm leading-relaxed font-normal [font-family:'Poppins',Helvetica]">
                                                    I accept the <span className="text-[#00d4ff] cursor-pointer hover:underline">Privacy Policy</span>.
                                                </Label>
                                            </div>
                                            {errors.privacy && <p className="text-red-500 text-xs [font-family:'Poppins',Helvetica]">{errors.privacy}</p>}
                                        </div>

                                        {/* API error banner */}
                                        {status === "error" && (
                                            <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
                                                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                                <p className="text-red-600 text-sm [font-family:'Poppins',Helvetica]">{errorMsg}</p>
                                            </div>
                                        )}

                                        {/* Submit button */}
                                        <button
                                            type="submit"
                                            disabled={status === "loading"}
                                            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 text-sm font-bold uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all [font-family:'Poppins',Helvetica]"
                                        >
                                            {status === "loading" ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    Sending…
                                                </>
                                            ) : (
                                                <>
                                                    Send Message <Send className="ml-1 w-4 h-4" />
                                                </>
                                            )}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Map ───────────────────────────────────────────────────────── */}
            <section className="h-[500px] w-full relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204383.69678149806!2d174.6063628352697!3d-36.862143169733036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x500ef6143a29917!2sAuckland%2C%20New%20Zealand!5e0!3m2!1sen!2sus!4v1705295058032!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(100%) contrast(1.2) opacity(0.8)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Auckland Location"
                    className="absolute inset-0"
                />
            </section>
        </main>
    );
};
