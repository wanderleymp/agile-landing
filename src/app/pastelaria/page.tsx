import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { HeroSegmento, ControleSegmento, CTAFinalSegmento } from '@/templates/SegmentoTemplate'
import ImplantacaoSection from '@/components/ImplantacaoSection'
import ProvaSocialSection from '@/components/ProvaSocialSection'
import { Calculator, Tablet, ShoppingBag } from 'lucide-react'

export default function PastelariaPage() {
  const heroProps = {
    title: "Sua pastelaria está no controle, ou na estatística dos 80% que fecham?",
    subtitle: "8 em cada 10 pastelarias fecham por falta de controle. O Sistema Colibri te dá o controle exato da produção, validade e estoque, para você parar de 'pagar para trabalhar' e começar a lucrar de verdade.",
    backgroundImage: "/images/pastelaria/pastelaria-hero-bg.jpg"
  }

  const controleProps = {
    features: [
      {
        icon: Calculator,
        title: "Produção exata com controle de validade",
        description: "Saiba exatamente quanto produzir de cada sabor. O Colibri controla a validade de cada ingrediente e sugere a produção ideal.",
        image: "/images/pastelaria/producao-pastelaria.jpg"
      },
      {
        icon: Tablet,
        title: "Comanda rápida que não trava no horário de pico",
        description: "Sistema ágil para atendimento rápido. Tablet, celular ou computador enviam o pedido direto para a produção.",
        image: "/images/pastelaria/pdv-pastelaria.jpg"
      },
      {
        icon: ShoppingBag,
        title: "Integração total com delivery próprio e iFood",
        description: "Receba pedidos do seu app ou do iFood direto no caixa, sem redigitação. Controle de estoque automático.",
        image: "/images/pastelaria/delivery-pastelaria.jpg"
      }
    ]
  }

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSegmento {...heroProps} />
      <ControleSegmento {...controleProps} />
      <ImplantacaoSection />
      <ProvaSocialSection />
      <CTAFinalSegmento 
        title="Não seja uma estatística. Tome o controle da sua pastelaria."
        subtitle="Peça uma demonstração gratuita e veja como a Agile + Colibri podem garantir o lucro e a sobrevivência da sua pastelaria."
        buttonText="AGENDAR MINHA DEMONSTRAÇÃO"
      />
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppButton />
    </main>
  )
}