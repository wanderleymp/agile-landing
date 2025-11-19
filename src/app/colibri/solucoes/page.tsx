import Header from '@/components/colibri/Header';
import Footer from '@/components/colibri/Footer';
import HeroSection from '@/components/colibri/HeroSection';
import FeatureSection from '@/components/colibri/FeatureSection';
import Link from 'next/link';
import { Smartphone, Monitor, Cloud, BarChart3, ChefHat, ShoppingBag, ArrowRight } from 'lucide-react';

export default function SolucoesPage() {
    return (
        <div className="min-h-screen bg-white font-inter">
            <Header />

            <main>
                <HeroSection
                    title="Um ecossistema completo para o Food Service"
                    subtitle="Seu restaurante, do seu jeito: escolha a solução ideal para você e evolua junto com a Colibri."
                    ctaText="Falar com consultor"
                    ctaLink="https://wa.me/5519999999999"
                />

                {/* Solutions Grid */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Tudo o que você precisa em um só lugar
                            </h2>
                            <p className="text-gray-600 text-lg">
                                Conheça nossas soluções integradas para otimizar cada etapa do seu negócio.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Solution Card 1 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <Monitor className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">Sistema PDV Completo</h3>
                                <p className="text-gray-600 mb-4">
                                    Facilidade e agilidade no atendimento. Realize pedidos, controle pagamentos e acompanhe o fluxo de caixa em tempo real.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Funciona Online e Offline</li>
                                    <li>• Emissão fiscal integrada</li>
                                    <li>• Controle de estoque</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20no%20PDV%20Colibri" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>

                            {/* Solution Card 2 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <BarChart3 className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">Gestão Inteligente</h3>
                                <p className="text-gray-600 mb-4">
                                    Relatórios detalhados e dashboards interativos para monitorar faturamento e otimizar seu negócio.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Dados em tempo real</li>
                                    <li>• Acesso via celular</li>
                                    <li>• Análise de desempenho</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20na%20Gestão%20Colibri" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>

                            {/* Solution Card 3 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <Cloud className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">Tecnologia na Nuvem</h3>
                                <p className="text-gray-600 mb-4">
                                    Acesse seu sistema de qualquer lugar. Mais segurança, menos custos e operação sempre conectada.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Sem servidores locais</li>
                                    <li>• Backups automáticos</li>
                                    <li>• Alta disponibilidade</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20na%20Nuvem%20Colibri" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>

                            {/* Solution Card 4 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <Smartphone className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">Autoatendimento & Mobile</h3>
                                <p className="text-gray-600 mb-4">
                                    Totens e tablets que agilizam o pedido e reduzem filas, proporcionando uma experiência moderna.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Cardápio digital</li>
                                    <li>• Pagamento autônomo</li>
                                    <li>• Menor custo operacional</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20no%20Autoatendimento" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>

                            {/* Solution Card 5 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <ChefHat className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">KDS (Cozinha)</h3>
                                <p className="text-gray-600 mb-4">
                                    Organize a produção com telas interativas na cozinha, eliminando papel e erros de comunicação.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Pedidos ordenados</li>
                                    <li>• Tempo de preparo</li>
                                    <li>• Integração total</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20no%20KDS" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>

                            {/* Solution Card 6 */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                <ShoppingBag className="text-laranja-energia mb-6 group-hover:scale-110 transition-transform" size={48} />
                                <h3 className="text-xl font-bold mb-3">Delivery Integrado</h3>
                                <p className="text-gray-600 mb-4">
                                    Centralize pedidos de iFood, Rappi e outros apps direto no seu PDV, sem redigitação.
                                </p>
                                <ul className="text-sm text-gray-500 space-y-2 mb-6">
                                    <li>• Gestão unificada</li>
                                    <li>• Menos erros</li>
                                    <li>• Maior agilidade</li>
                                </ul>
                                <Link href="https://wa.me/5519999999999?text=Tenho%20interesse%20no%20Delivery" target="_blank" className="inline-flex items-center text-laranja-energia font-semibold hover:gap-2 transition-all">
                                    Quero saber mais <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <FeatureSection
                    title="Por que escolher a Colibri?"
                    description="Mais do que um sistema, somos parceiros do seu crescimento."
                    features={[
                        {
                            title: "Experiência de Mercado",
                            description: "Mais de 35 anos dedicados exclusivamente ao setor de Food Service."
                        },
                        {
                            title: "Suporte Especializado",
                            description: "Equipe pronta para atender você 24 horas por dia, 7 dias por semana."
                        },
                        {
                            title: "Inovação Constante",
                            description: "Tecnologia que evolui com as tendências do mercado e as necessidades dos clientes."
                        }
                    ]}
                    imageSrc="https://images.unsplash.com/photo-1556740749-887f6717d7e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                />
            </main>

            <Footer />
        </div>
    );
}
