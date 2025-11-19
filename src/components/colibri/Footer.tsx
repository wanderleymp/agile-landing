import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8 font-inter">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div>
                        <Link href="/colibri" className="flex items-center gap-3 mb-6">
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-white leading-none">Agile</span>
                                <span className="text-[10px] text-gray-400 uppercase tracking-wider">Gestão</span>
                            </div>
                            <div className="h-8 w-px bg-gray-700 mx-1"></div>
                            <span className="text-2xl font-bold text-laranja-energia">Colibri</span>
                        </Link>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            A união perfeita entre gestão contábil especializada e a melhor tecnologia para Food Service do mercado.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-laranja-energia transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-laranja-energia transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-laranja-energia transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-laranja-energia">Navegação</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/colibri" className="text-gray-400 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/colibri/solucoes" className="text-gray-400 hover:text-white transition-colors">
                                    Soluções Colibri
                                </Link>
                            </li>
                            <li>
                                <Link href="#beneficios" className="text-gray-400 hover:text-white transition-colors">
                                    Diferenciais Agile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Solutions Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-laranja-energia">Soluções</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/colibri/solucoes" className="text-gray-400 hover:text-white transition-colors">
                                    PDV Completo
                                </Link>
                            </li>
                            <li>
                                <Link href="/colibri/solucoes" className="text-gray-400 hover:text-white transition-colors">
                                    Autoatendimento
                                </Link>
                            </li>
                            <li>
                                <Link href="/colibri/solucoes" className="text-gray-400 hover:text-white transition-colors">
                                    Gestão KDS
                                </Link>
                            </li>
                            <li>
                                <Link href="/colibri/solucoes" className="text-gray-400 hover:text-white transition-colors">
                                    Delivery Integrado
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-laranja-energia">Fale Conosco</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400">
                                <MapPin size={20} className="shrink-0 mt-1 text-laranja-energia" />
                                <span>
                                    Atendimento em todo o Brasil<br />
                                    Sede: São Paulo - SP
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <Mail size={20} className="text-laranja-energia" />
                                <a href="mailto:contato@agilegestao.com.br" className="hover:text-white transition-colors">
                                    contato@agilegestao.com.br
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <Phone size={20} className="text-laranja-energia" />
                                <a href="tel:+5519999999999" className="hover:text-white transition-colors">
                                    (19) 9 9999-9999
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Agile Gestão. Parceiro Oficial Colibri.</p>
                </div>
            </div>
        </footer>
    );
}
