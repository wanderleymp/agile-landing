'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { useState } from 'react'
import { ArrowRight, MessageCircle, Calendar, Wrench, Headphones, Calculator, Tablet, ShoppingBag } from 'lucide-react'
import * as analytics from '@/lib/analytics'
import Image from 'next/image'

// Componentes genéricos que podem ser reutilizados
export function HeroSegmento({ 
  title, 
  subtitle, 
  backgroundImage,
  primaryButtonText = "QUERO UMA DEMONSTRAÇÃO AGORA",
  secondaryButtonText = "Falar com Especialista no WhatsApp"
}: {
  title: string;
  subtitle: string;
  backgroundImage: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
}) {
  const [isHovered, setIsHovered] = useState(false)

  const handleDemoClick = () => {
    analytics.trackWhatsAppClick(`Hero Segmento - Demo Button`)
    const message = `Olá! Gostaria de agendar uma demonstração do Sistema Colibri para minha empresa.`
    window.open(`https://wa.me/5569984049494?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleWhatsAppClick = () => {
    analytics.trackWhatsAppClick(`Hero Segmento - WhatsApp Link`)
    const message = `Olá! Gostaria de falar com um especialista sobre o Sistema Colibri.`
    window.open(`https://wa.me/5569984049494?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${backgroundImage}')` }}></div>
      <div className="absolute inset-0 bg-gradient-to-br from-azul-confianca/90 to-verde-sucesso/90"></div>
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-poppins font-bold text-3xl md:text-5xl text-white mb-6 leading-tight">
            {title}
          </h1>
          
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleDemoClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="bg-amarelo-destaque hover:bg-yellow-400 text-azul-confianca font-bold py-4 px-8 rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center text-lg"
            >
              {primaryButtonText}
              <ArrowRight 
                className={`w-5 h-5 ml-2 transition-transform duration-300 ${
                  isHovered ? 'translate-x-1' : ''
                }`} 
              />
            </button>
            
            <button 
              onClick={handleWhatsAppClick}
              className="bg-transparent border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-azul-confianca transition-all duration-300 flex items-center text-lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {secondaryButtonText}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ControleSegmento({ 
  features 
}: { 
  features: Array<{
    icon: string;
    title: string;
    description: string;
    image: string;
  }>
}) {
  // Mapeia strings para componentes de ícones
  const iconMap: Record<string, React.ComponentType<{className?: string}>> = {
    'Calculator': () => <Calculator className="w-8 h-8 text-white" />,
    'Tablet': () => <Tablet className="w-8 h-8 text-white" />,
    'ShoppingBag': () => <ShoppingBag className="w-8 h-8 text-white" />,
    'Calendar': () => <Calendar className="w-10 h-10 text-white" />,
    'Wrench': () => <Wrench className="w-10 h-10 text-white" />,
    'Headphones': () => <Headphones className="w-10 h-10 text-white" />,
  }

  return (
    <section className="py-20 bg-white">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-cinza-escuro mb-6">
            Do pedido ao lucro: o controle que seu negócio precisa.
          </h2>
        </div>

        <div className="space-y-16">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon] || iconMap['Calculator'];
            return (
              <div 
                key={index} 
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8`}
              >
                <div className="md:w-1/2">
                  <div className="bg-cinza-claro rounded-xl p-6 shadow-lg">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={500}
                      height={300}
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                </div>
                <div className="md:w-1/2">
                  <div className="w-16 h-16 bg-azul-confianca rounded-xl flex items-center justify-center mb-6">
                    <IconComponent />
                  </div>
                  <h3 className="font-poppins font-bold text-2xl text-cinza-escuro mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-cinza-medio text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function CTAFinalSegmento({ 
  title = "Não seja uma estatística. Tome o controle.",
  subtitle = "Peça uma demonstração gratuita e veja como a Agile + Colibri podem garantir o lucro e a sobrevivência do seu negócio.",
  buttonText = "AGENDAR MINHA DEMONSTRAÇÃO"
}: {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}) {
  const [isHovered, setIsHovered] = useState(false)

  const handleScheduleClick = () => {
    analytics.trackWhatsAppClick('CTA Final Segmento - Schedule Button')
    const message = "Olá! Gostaria de agendar uma demonstração gratuita do Sistema Colibri."
    window.open(`https://wa.me/5569984049494?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section className="py-20 bg-cinza-claro">
      <div className="section-container">
        <div className="bg-gradient-to-br from-azul-confianca to-verde-sucesso rounded-2xl p-8 md:p-12 text-center text-white max-w-4xl mx-auto">
          <h2 className="font-poppins font-bold text-2xl md:text-3xl mb-6">
            {title}
          </h2>
          
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            {subtitle}
          </p>
          
          <button 
            onClick={handleScheduleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="bg-amarelo-destaque hover:bg-yellow-400 text-azul-confianca font-bold py-4 px-8 rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center mx-auto text-lg"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {buttonText}
            <ArrowRight 
              className={`w-5 h-5 ml-2 transition-transform duration-300 ${
                isHovered ? 'translate-x-1' : ''
              }`} 
            />
          </button>
        </div>
      </div>
    </section>
  )
}

// Componentes reutilizáveis
export function ImplantacaoSection() {
  const steps = [
    {
      icon: 'Calendar',
      title: "Agende sua Demo",
      description: "Analisamos seu negócio e mostramos a solução exata."
    },
    {
      icon: 'Wrench',
      title: "Implantação e Treinamento",
      description: "Nossa equipe (com 25 anos de experiência) instala e treina todo o seu time."
    },
    {
      icon: 'Headphones',
      title: "Suporte Local (RO/AC)",
      description: "Você nunca fica na mão. Tenha suporte rápido e local quando precisar."
    }
  ]

  const iconMap: Record<string, React.ComponentType<{className?: string}>> = {
    'Calendar': Calendar,
    'Wrench': Wrench,
    'Headphones': Headphones,
  }

  return (
    <section className="py-20 bg-cinza-claro">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-cinza-escuro mb-4">
            Como funciona a implantação?
          </h2>
          <p className="text-lg text-cinza-medio max-w-3xl mx-auto">
            Um processo simples e eficiente para garantir que você tenha sucesso com o Colibri
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = iconMap[step.icon] || Calendar;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl p-8 shadow-lg card-hover text-center"
              >
                <div className="w-20 h-20 bg-azul-confianca rounded-full flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-xl text-cinza-escuro mb-4">
                  {step.title}
                </h3>
                <p className="text-cinza-medio">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ProvaSocialSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-azul-confianca to-verde-sucesso">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-6">
            As maiores redes do Brasil confiam no Colibri.
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Junte-se aos 50.000 estabelecimentos que usam o sistema #1 do Brasil. 
            Somos representantes oficiais Colibri há 25 anos em Rondônia e Acre.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50k+</div>
              <div className="text-white/80">Estabelecimentos</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">R$28B</div>
              <div className="text-white/80">Em Transações</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">25+</div>
              <div className="text-white/80">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">RO/AC</div>
              <div className="text-white/80">Representantes Oficiais</div>
            </div>
          </div>
        </div>

        {/* Logos de autoridade */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center">
            <div className="flex justify-center">
              <div className="bg-white/20 rounded-lg p-4 w-32 h-16 flex items-center justify-center">
                <span className="text-white font-bold text-lg">DOM</span>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/20 rounded-lg p-4 w-32 h-16 flex items-center justify-center">
                <span className="text-white font-bold text-lg">OTEQUE</span>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/20 rounded-lg p-4 w-32 h-16 flex items-center justify-center">
                <span className="text-white font-bold text-lg">GALERIA</span>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white/20 rounded-lg p-4 w-32 h-16 flex items-center justify-center">
                <span className="text-white font-bold text-lg">MICH</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-white/80 italic">
            Usado por grandes redes e reconhecido pelo D.O.M. e melhores restaurantes do Brasil.
          </p>
        </div>
      </div>
    </section>
  )
}