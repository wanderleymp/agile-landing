import Header from '@/components/colibri/Header';
import Footer from '@/components/colibri/Footer';
import HeroSection from '@/components/colibri/HeroSection';
import FeatureSection from '@/components/colibri/FeatureSection';
import Link from 'next/link';
import { CheckCircle2, Phone, ShieldCheck, TrendingUp, Users } from 'lucide-react';

export default function ColibriHome() {
    return (
        <div className="min-h-screen bg-white font-inter">
            <Header />

            <main>
                {/* Hero Section - Foco em Conversão */}
                <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay" />
                    </div>

                    <div className="container mx-auto px-4 md:px-6 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-white/20">
                                <span className="text-laranja-energia font-bold">Agile + Colibri</span>
                                <span className="text-gray-300 text-sm">A parceria que transforma seu negócio</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                                Gestão Contábil Especializada +<br />
                                <span className="text-laranja-energia">A Melhor Tecnologia para Food Service</span>
                            </h1>

                            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
                                Tenha o controle total do seu restaurante com a união da expertise contábil da Agile e a potência do sistema Colibri.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="https://wa.me/5519999999999"
                                    target="_blank"
                                    className="flex items-center justify-center gap-2 bg-verde-sucesso hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                                >
                                    <Phone size={20} />
                                    Falar com Consultor Especialista
                                </Link>

                                <Link
                                    href="/colibri/solucoes"
                                    className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all"
                                >
                                    Conhecer Soluções
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Por que Agile + Colibri? (Diferenciais) */}
                <section id="beneficios" className="py-20 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Por que contratar Colibri com a Agile?
                            </h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                Não entregamos apenas um software. Entregamos uma solução completa de gestão para o seu sucesso.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                                    <ShieldCheck className="text-laranja-energia" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Suporte Integrado</h3>
                                <p className="text-gray-600">
                                    Você não precisa ligar para vários lugares. A Agile oferece suporte de primeiro nível para garantir que sua operação nunca pare.
                                </p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                                    <TrendingUp className="text-laranja-energia" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Visão Financeira</h3>
                                <p className="text-gray-600">
                                    Configuramos o Colibri para gerar os dados que sua contabilidade precisa. Menos burocracia, mais inteligência financeira.
                                </p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                                    <Users className="text-laranja-energia" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Implantação Assistida</h3>
                                <p className="text-gray-600">
                                    Nossa equipe acompanha a instalação e treina seus funcionários para extrair o máximo da ferramenta desde o primeiro dia.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Feature Section - Tecnologia */}
                <FeatureSection
                    title="Tecnologia de ponta para sua operação"
                    description="O sistema Colibri é líder de mercado por um motivo: ele funciona. Robusto, estável e cheio de recursos para vender mais."
                    features={[
                        {
                            title: "Agilidade no Atendimento",
                            description: "Reduza filas e aumente a produtividade da sua equipe com PDV intuitivo e autoatendimento."
                        },
                        {
                            title: "Controle Total",
                            description: "Tenha todos os pedidos, relatórios e operações conectados em tempo real em um único lugar."
                        },
                        {
                            title: "Inteligência Artificial",
                            description: "Mais inteligência, precisão e performance para aumentar suas vendas com dados acionáveis."
                        }
                    ]}
                    imageSrc="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                />

                {/* Social Proof Placeholder */}
                <section id="depoimentos" className="py-20 bg-gray-900 text-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Quem usa aprova
                            </h2>
                            <p className="text-gray-400 text-lg">
                                Junte-se aos clientes Agile que transformaram seus restaurantes com Colibri.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Placeholder Testimonials */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
                                    <div className="flex gap-1 text-amarelo-destaque mb-4">
                                        {'★'.repeat(5)}
                                    </div>
                                    <p className="text-gray-300 mb-6 italic">
                                        "A integração da contabilidade Agile com o sistema Colibri mudou nossa gestão. Agora tenho números reais para tomar decisão."
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gray-600 rounded-full" />
                                        <div>
                                            <div className="font-bold">Cliente Parceiro {i}</div>
                                            <div className="text-sm text-gray-400">Restaurante Exemplo</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Final */}
                <section className="py-20 bg-laranja-energia text-white text-center">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Pronto para profissionalizar sua gestão?
                        </h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            Fale agora com um consultor Agile e descubra o plano ideal para o seu negócio.
                        </p>
                        <Link
                            href="https://wa.me/5519999999999"
                            target="_blank"
                            className="inline-flex items-center gap-2 bg-white text-laranja-energia hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl"
                        >
                            <Phone size={24} />
                            Solicitar Proposta
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
