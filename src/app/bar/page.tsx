import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { HeroSegmento, ControleSegmento, CTAFinalSegmento } from '@/templates/SegmentoTemplate'
import ImplantacaoSection from '@/components/ImplantacaoSection'
import ProvaSocialSection from '@/components/ProvaSocialSection'
import { Calculator, Tablet, ShoppingBag } from 'lucide-react'

export default function BarPage() {
  const heroProps = {
    title: "Seu bar está no controle, ou na estatística dos 80% que fecham?",
    subtitle: "8 em cada 10 bares fecham por falta de controle. O Sistema Colibri te dá o controle exato das comandas, estoque e integração com delivery, para você parar de 'pagar para trabalhar' e começar a lucrar de verdade.",
    backgroundImage: "/images/bar/bar-hero-bg.jpg"
  }

  const controleProps = {
    features: [
      {
        icon: Calculator,
        title: "Controle exato de cada comanda",
        description: "Saiba o valor real de cada mesa e cliente. O Colibri integra consumo, gorjeta e divisão de conta automaticamente.",
        image: "/images/bar/comanda-bar.jpg"
      },
      {
        icon: Tablet,
        title: "PDV que aguenta o 'rush' do happy hour",
        description: "Sistema rápido que não trava na hora do rush. Tablet, celular ou computador enviam o pedido direto para a cozinha.",
        image: "/images/bar/pdv-bar.jpg"
      },
      {
        icon: ShoppingBag,
        title: "Integração total com iFood, Uber Eats e Delivery Próprio",
        description: "Receba pedidos de todos os canais direto no caixa, sem redigitação. O pedido já entra na fila da cozinha e no controle de estoque.",
        image: "/images/bar/delivery-bar.jpg"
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
        title="Não seja uma estatística. Tome o controle do seu bar."
        subtitle="Peça uma demonstração gratuita e veja como a Agile + Colibri podem garantir o lucro e a sobrevivência do seu bar."
        buttonText="AGENDAR MINHA DEMONSTRAÇÃO"
      />
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppButton />
    </main>
  )
}