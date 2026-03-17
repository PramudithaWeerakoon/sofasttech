import { useState } from "react";
import { Checkbox } from "../../components/ui/checkbox";
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from "lucide-react";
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
                await res.json().catch(() => ({}));
                // setErrorMsg(data.error ?? "Something went wrong. Please try again.");
                setStatus("error");
            }
        } catch {
            // setErrorMsg("Network error. Please check your connection and try again.");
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
            <section className="relative h-[500px] lg:h-[650px] flex items-center overflow-hidden bg-[#0a0f1e]">
                {/* Dynamic Mesh Gradients */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                            x: [0, 100, 0],
                            y: [0, 50, 0],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-[20%] -left-[10%] w-[60%] h-[80%] bg-indigo-600/30 blur-[120px] rounded-full"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [0, -90, 0],
                            x: [0, -80, 0],
                            y: [0, -40, 0],
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[70%] bg-cyan-500/20 blur-[100px] rounded-full"
                    />
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
                </div>

                {/* Floating Decorative Shapes */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -30, 0],
                                rotate: [0, 360],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: 10 + i * 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute w-24 h-24 border border-white/10 rounded-2xl"
                            style={{
                                left: `${20 + i * 30}%`,
                                top: `${30 + i * 20}%`,
                                rotate: "45deg",
                            }}
                        />
                    ))}
                </div>

                <div className="relative z-10 w-full px-6 sm:px-12 lg:px-24 xl:px-32 flex flex-col md:flex-row justify-center md:justify-between items-center md:items-end pb-12 md:pb-24 h-full">
                    <div className="flex flex-col gap-4 text-center md:text-left">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-xs"
                        >
                            Get In Touch
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="[font-family:'Poppins',Helvetica] text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1]"
                        >
                            Let's Build <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                                Something Great
                            </span>
                        </motion.h1>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-3 text-sm font-bold tracking-widest mt-8 md:mt-0 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10"
                    >
                        <a href="/" className="[font-family:'Poppins',Helvetica] text-white/60 hover:text-white uppercase transition-colors">Home</a>
                        <span className="text-cyan-500 text-[10px]">▶</span>
                        <span className="[font-family:'Poppins',Helvetica] text-white uppercase">Contact Us</span>
                    </motion.div>
                </div>
            </section>

            {/* ── Contact Section ─────────────────────────────────────────── */}
            <section className="py-16 md:py-24 bg-white relative">
                <div className="absolute inset-0 bg-slate-50/50 -z-10" />
                <div className="px-6 md:px-12 lg:px-24 xl:px-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
                        {/* Left: Info Grid */}
                        <div className="space-y-12">
                            <div>
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="text-indigo-600 font-bold tracking-widest uppercase text-xs mb-4 block"
                                >
                                    // Get In Touch
                                </motion.span>
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    className="[font-family:'Poppins',Helvetica] font-black text-slate-900 text-3xl sm:text-4xl lg:text-6xl tracking-tight leading-tight mb-6 md:mb-8"
                                >
                                    Let's Start <br />
                                    <span className="text-indigo-600">The Future</span> Together
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="text-slate-500 text-lg leading-relaxed max-w-lg font-medium"
                                >
                                    Have a vision? We have the team. Reach out and let's discuss how we can accelerate your digital transformation.
                                </motion.p>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                {[
                                    {
                                        icon: Phone,
                                        title: "Call Us",
                                        lines: ["+94 77 375 7039"],
                                        gradient: "from-blue-500/20 to-indigo-500/20",
                                        iconColor: "text-blue-600",
                                    },
                                    {
                                        icon: Mail,
                                        title: "Email Us",
                                        lines: ["hello@sofasttech.com"],
                                        gradient: "from-indigo-500/20 to-purple-500/20",
                                        iconColor: "text-indigo-600",
                                    },
                                    {
                                        icon: MapPin,
                                        title: "Visit Us",
                                        lines: ["Level 12, 123 Queen Street", "Auckland CBD, New Zealand"],
                                        gradient: "from-purple-500/20 to-pink-500/20",
                                        iconColor: "text-purple-600",
                                    },
                                ].map(({ icon: Icon, title, lines, gradient, iconColor }) => (
                                    <motion.div
                                        key={title}
                                        whileHover={{ y: -5 }}
                                        className="group p-6 sm:p-8 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
                                    >
                                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                            <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${iconColor}`} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-xl mb-1">{title}</h4>
                                            {lines.map((l) => (
                                                <p key={l} className="text-slate-500 font-medium">{l}</p>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Premium Form */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-[3rem] blur-2xl opacity-10" />
                            <div className="relative bg-white/80 backdrop-blur-xl p-6 sm:p-10 lg:p-14 shadow-2xl rounded-[2.5rem] border border-white/40 overflow-hidden">
                                <AnimatePresence mode="wait">
                                    {status === "success" ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="text-center py-20 flex flex-col items-center gap-6"
                                        >
                                            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center border-2 border-green-500/20">
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", damping: 12 }}
                                                >
                                                    <CheckCircle className="w-12 h-12 text-green-500" />
                                                </motion.div>
                                            </div>
                                            <div>
                                                <h3 className="text-3xl font-black text-slate-900 mb-2">Message Received!</h3>
                                                <p className="text-slate-500 font-medium">We'll get back to you within 24 hours.</p>
                                            </div>
                                            <button
                                                onClick={() => setStatus("idle")}
                                                className="mt-4 text-indigo-600 font-bold hover:text-indigo-800 transition-colors uppercase tracking-widest text-xs"
                                            >
                                                Send Another Message
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.form
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            onSubmit={handleSubmit}
                                            className="space-y-8"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 pl-1">First Name</label>
                                                    <input
                                                        className={`${inputCls} !bg-white focus:bg-white shadow-sm`}
                                                        placeholder="John"
                                                        value={form.firstName}
                                                        onChange={set("firstName")}
                                                    />
                                                    {errors.firstName && <p className="text-red-500 text-[10px] font-bold mt-1 pl-1 uppercase">{errors.firstName}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 pl-1">Last Name</label>
                                                    <input
                                                        className={`${inputCls} !bg-white focus:bg-white shadow-sm`}
                                                        placeholder="Doe"
                                                        value={form.lastName}
                                                        onChange={set("lastName")}
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 pl-1">Email Address</label>
                                                    <input
                                                        className={`${inputCls} !bg-white focus:bg-white shadow-sm`}
                                                        placeholder="john@example.com"
                                                        value={form.email}
                                                        onChange={set("email")}
                                                    />
                                                    {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1 pl-1 uppercase">{errors.email}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 pl-1">Phone Number</label>
                                                    <input
                                                        className={`${inputCls} !bg-white focus:bg-white shadow-sm`}
                                                        placeholder="+94 77 375 7039"
                                                        value={form.phone}
                                                        onChange={set("phone")}
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 pl-1">Project Details</label>
                                                <textarea
                                                    className={`${textareaCls} !bg-white focus:bg-white shadow-sm`}
                                                    placeholder="Briefly describe your project goals..."
                                                    value={form.message}
                                                    onChange={set("message")}
                                                />
                                                {errors.message && <p className="text-red-500 text-[10px] font-bold mt-1 pl-1 uppercase">{errors.message}</p>}
                                            </div>

                                            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                                <Checkbox
                                                    id="privacy"
                                                    checked={form.privacy}
                                                    onCheckedChange={(checked) => setForm(p => ({ ...p, privacy: !!checked }))}
                                                    className="mt-1 border-slate-300 shadow-none data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600 transition-colors"
                                                />
                                                <div className="space-y-1">
                                                    <label htmlFor="privacy" className="text-xs text-slate-500 leading-tight block font-medium">
                                                        I agree to the <span className="text-indigo-600 font-bold hover:underline cursor-pointer">Privacy Policy</span> and data processing terms.
                                                    </label>
                                                    {errors.privacy && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.privacy}</p>}
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={status === "loading"}
                                                className="w-full relative py-6 bg-slate-900 overflow-hidden text-white rounded-full font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-slate-800 transition-all disabled:opacity-50 group"
                                            >
                                                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 group-hover:h-full transition-all duration-300 -z-10 opacity-20" />
                                                <span className="flex items-center justify-center gap-3">
                                                    {status === "loading" ? (
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                    ) : (
                                                        <>Send Inquiry <Send className="w-5 h-5" /></>
                                                    )}
                                                </span>
                                            </button>
                                        </motion.form>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Map Section ───────────────────────────────────────────── */}
            <section className="h-[400px] md:h-[600px] w-full relative">
                <div className="absolute inset-0 bg-slate-900 z-10 pointer-events-none opacity-10" />
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.428315183424!2d174.763331!3d-36.845831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x500ef6143a29917!2s123%20Queen%20Street%2C%20Auckland%20Central%2C%20Auckland%201010!5e0!3m2!1sen!2snz!4v1705300000000!5m2!1sen!2snz"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(1) contrast(1.2) invert(0.1)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Colombo Location"
                    className="absolute inset-0"
                />
                
                {/* Floating Map Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-3rem)] max-w-md"
                >
                    <div className="bg-white/90 backdrop-blur-xl px-6 sm:px-10 py-5 sm:py-6 rounded-3xl shadow-2xl border border-white/40 flex items-center gap-4 sm:gap-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 shrink-0">
                            <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div>
                            <h5 className="font-black text-slate-900 uppercase tracking-widest text-[10px] mb-1">Our Headquarters</h5>
                            <p className="font-bold text-slate-600 text-sm">123 Queen Street, Auckland CBD</p>
                        </div>
                    </div>
                </motion.div>
            </section>
        </main>
    );
};
