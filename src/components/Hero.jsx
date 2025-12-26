import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-sm font-medium text-white/80">Leading Digital Agency</span>
                    </motion.div>

                    <h1 className="text-5xl lg:text-7xl font-bold font-heading leading-tight mb-6">
                        We Build <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Digital</span>{' '}
                        <span className="text-accent relative">
                            Excellence
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Zentrova IT Services empowers your business with cutting-edge web solutions,
                        strategic digital marketing, and robust lead generation designed to scale.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                        <button className="btn-primary flex items-center gap-2 group">
                            Start Project
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white font-medium">
                            View Our Work
                        </button>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-white/40">
                        <div className="flex flex-col items-center lg:items-start text-sm">
                            <span className="text-2xl font-bold text-white">200+</span>
                            <span>Projects Done</span>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="flex flex-col items-center lg:items-start text-sm">
                            <span className="text-2xl font-bold text-white">98%</span>
                            <span>Satisfaction</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    {/* Abstract 3D-like Composition */}
                    <div className="relative w-full h-[600px] perspective-1000">
                        <motion.div
                            className="absolute top-10 left-10 w-64 h-80 glass-card p-6 flex flex-col justify-between"
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="w-12 h-12 rounded-full bg-[#242348] flex items-center justify-center mb-4">
                                <Zap className="text-accent" />
                            </div>
                            <div>
                                <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                                <div className="h-2 w-32 bg-white/10 rounded" />
                            </div>
                            <div className="mt-4 text-4xl font-bold text-white">10x</div>
                            <div className="text-sm text-white/50">Faster Growth</div>
                        </motion.div>

                        <motion.div
                            className="absolute top-40 right-10 w-72 h-64 glass-card p-6 border-accent/30"
                            animate={{ y: [0, 30, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                                    <TrendingUp className="text-accent" />
                                </div>
                                <div className="font-semibold">Analytics</div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-accent"
                                            initial={{ width: 0 }}
                                            animate={{ width: "80%" }}
                                            transition={{ duration: 2, delay: 1 }}
                                        />
                                    </div>
                                    <span className="text-xs">80%</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-purple-500"
                                            initial={{ width: 0 }}
                                            animate={{ width: "65%" }}
                                            transition={{ duration: 2, delay: 1.2 }}
                                        />
                                    </div>
                                    <span className="text-xs">65%</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute bottom-20 left-32 w-80 h-40 glass-card p-6 flex items-center gap-4"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        >
                            <Shield className="w-12 h-12 text-green-400" />
                            <div>
                                <h4 className="font-bold text-lg">Secure & Reliable</h4>
                                <p className="text-sm text-white/50">Enterprise grade protection</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
