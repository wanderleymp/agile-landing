'use client';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100 font-inter">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo Co-branding */}
                    <Link href="/colibri" className="flex items-center gap-3 group">
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-900 leading-none">Agile</span>
                            <span className="text-[10px] text-gray-500 uppercase tracking-wider">Gestão</span>
                        </div>
                        <div className="h-8 w-px bg-gray-300 mx-1"></div>
                        <span className="text-2xl font-bold text-laranja-energia group-hover:opacity-80 transition-opacity">Colibri</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="/colibri/solucoes" className="text-gray-600 hover:text-laranja-energia font-medium transition-colors">
                            Soluções
                        </Link>
                        <Link href="#beneficios" className="text-gray-600 hover:text-laranja-energia font-medium transition-colors">
                            Por que Agile?
                        </Link>
                        <Link href="#depoimentos" className="text-gray-600 hover:text-laranja-energia font-medium transition-colors">
                            Clientes
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="https://wa.me/5519999999999" // Substituir pelo número real
                            target="_blank"
                            className="flex items-center gap-2 bg-verde-sucesso hover:bg-green-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            <Phone size={18} />
                            <span>Falar com Consultor</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
                    <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                        <Link
                            href="/colibri/solucoes"
                            className="text-gray-600 hover:text-laranja-energia font-medium py-2 border-b border-gray-50"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Soluções
                        </Link>
                        <Link
                            href="#beneficios"
                            className="text-gray-600 hover:text-laranja-energia font-medium py-2 border-b border-gray-50"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Por que Agile?
                        </Link>
                        <Link
                            href="https://wa.me/5519999999999"
                            target="_blank"
                            className="flex items-center justify-center gap-2 bg-verde-sucesso text-white px-6 py-3 rounded-full font-semibold mt-2"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Phone size={18} />
                            Falar com Consultor
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
