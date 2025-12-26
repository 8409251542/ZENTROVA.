const Footer = () => {
    return (
        <footer className="bg-[#1a1936] py-12 border-t border-white/5">
            <div className="container grid md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-2xl font-bold font-heading text-white mb-4">
                        ZENTROVA<span className="text-accent">.</span>
                    </h2>
                    <p className="text-white/60 max-w-sm">
                        Helping businesses grow with innovative digital solutions and strategic marketing services.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Services</h4>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li className="hover:text-accent cursor-pointer transition-colors">Web Development</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">Digital Marketing</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">App Development</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">Cloud Services</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Company</h4>
                    <ul className="space-y-2 text-sm text-white/60">
                        <li className="hover:text-accent cursor-pointer transition-colors">About Us</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">Careers</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">Prviacy Policy</li>
                        <li className="hover:text-accent cursor-pointer transition-colors">Terms of Service</li>
                    </ul>
                </div>
            </div>
            <div className="container mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
                <p>&copy; {new Date().getFullYear()} Zentrova IT Services. All rights reserved.</p>
                <p>Designed with ❤️ in Noida</p>
            </div>
        </footer>
    );
};

export default Footer;

