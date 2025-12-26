import { motion } from 'framer-motion';
import { Code, Smartphone, BarChart3, Globe, Database, Megaphone } from 'lucide-react';

const services = [
    {
        icon: <Globe className="w-8 h-8" />,
        title: 'Web Development',
        description: 'Custom, high-performance websites built with modern technologies like React and Next.js.'
    },
    {
        icon: <Smartphone className="w-8 h-8" />,
        title: 'App Development',
        description: 'Native and cross-platform mobile applications that provide seamless user experiences.'
    },
    {
        icon: <BarChart3 className="w-8 h-8" />,
        title: 'Digital Marketing',
        description: 'Data-driven strategies including SEO, PPC, and Social Media to boost your online presence.'
    },
    {
        icon: <Megaphone className="w-8 h-8" />,
        title: 'Lead Generation',
        description: 'Targeted campaigns designed to capture high-quality leads and drive sales growth.'
    },
    {
        icon: <Code className="w-8 h-8" />,
        title: 'Custom Software',
        description: 'Tailored software solutions to streamline your business operations and efficiency.'
    },
    {
        icon: <Database className="w-8 h-8" />,
        title: 'Cloud Solutions',
        description: 'Scalable cloud infrastructure management and migration services for your enterprise.'
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
};

const Services = () => {
    return (
        <section id="services" className="section-padding relative">
            <div className="container">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold font-heading mb-4"
                    >
                        Our <span className="text-accent">Services</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 max-w-2xl mx-auto"
                    >
                        Comprehensive IT and digital solutions tailored to elevate your business in the digital landscape.
                    </motion.p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="glass-card p-8 group hover:bg-white/5 transition-colors duration-300 border-t border-white/5"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-white/60 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
