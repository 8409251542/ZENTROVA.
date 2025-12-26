import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Placeholder for Google App Script URL - User needs to provide this or we use a mock
        const SCRIPT_URL = 'YOUR_GOOGLE_APP_SCRIPT_WEB_APP_URL';

        try {
            // Simulation of submission for now to demonstrate UI
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Actual Fetch logic would look like this:
            /*
            await fetch(SCRIPT_URL, {
              method: 'POST',
              body: new URLSearchParams(formData),
            });
            */

            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="section-padding relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
                            Let's Build <br />
                            Something <span className="text-accent">Great</span>
                        </h2>
                        <p className="text-white/60 text-lg mb-8 leading-relaxed">
                            Have a project in mind? We'd love to hear from you.
                            Fill out the form and our team will get back to you within 24 hours.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 glass p-4 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                    <MapPin className="text-accent w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-1">Visit Us</h4>
                                    <p className="text-white/60">A-96, B-02, Sector-63,<br />Noida, Uttar Pradesh</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 glass p-4 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                    <Mail className="text-accent w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-1">Email Us</h4>
                                    <p className="text-white/60">info@zentrova.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 glass p-4 rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                    <Phone className="text-accent w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-1">Call Us</h4>
                                    <p className="text-white/60">+91 98765 43210</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-8 md:p-10 relative"
                    >
                        {status === 'success' ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4"
                                >
                                    <CheckCircle className="w-10 h-10 text-green-500" />
                                </motion.div>
                                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                <p className="text-white/60">We'll be in touch shortly.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-6 text-accent hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                                        placeholder="+91 90000 00000"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80">Your Message</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors resize-none"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {status === 'submitting' ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>Send Message <Send className="w-5 h-5" /></>
                                    )}
                                </button>
                                <p className="text-xs text-center text-white/40">
                                    By submitting, you agree to our privacy policy.
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
