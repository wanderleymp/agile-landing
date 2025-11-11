import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { HeroSegmento, ControleSegmento, CTAFinalSegmento } from '@/templates/SegmentoTemplate'
import ImplantacaoSection from '@/components/ImplantacaoSection'
import ProvaSocialSection from '@/components/ProvaSocialSection'
import { Calculator, Tablet, ShoppingBag } from 'lucide-react'

export default function HamburgueriaPage() {
  const heroProps = {
    title: "Sua hamburgueria está no controle, ou na estatística dos 80% que fecham?",
    subtitle: "8 em cada 10 hamburguerias fecham por falta de controle. O Sistema Colibri te dá o controle exato da ficha técnica, custo por item e estoque, para você parar de 'pagar para trabalhar' e começar a lucrar de verdade.",
    backgroundImage: "/images/hamburgueria/v2/hero-hamburgueria-v2.jpg"
  }

  const controleProps = {
    features: [
      {
        icon: Calculator,
        title: "Saiba o custo exato do seu 'Smash Burger'",
        description: "Controle o custo de cada ingrediente (150g de carne, 30g de queijo, 1 pão). O Colibri dá baixa automática no estoque a cada venda, baseado na sua ficha técnica.",
        image: "/images/hamburgueria/v2/ficha-tecnica-hamburgueria-v2.jpg"
      },
      {
        icon: Tablet,
        title: "Comanda que não trava na hora do 'rush'",
        description: "Um PDV rápido (tablet, celular ou computador) que envia o pedido direto para a cozinha (KDS). Menos erros, clientes mais felizes.",
        image: "/images/hamburgueria/v2/pdv-hamburgueria-v2.jpg"
      },
      {
        icon: ShoppingBag,
        title: "Integração total com iFood e Delivery Próprio",
        description: "Receba pedidos do iFood ou do seu app próprio direto no caixa, sem redigitação. O pedido já entra na fila da cozinha e no controle de estoque.",
        image: "/images/hamburgueria/v2/delivery-hamburgueria-v2.jpg"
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
        title="Não seja uma estatística. Tome o controle da sua hamburgueria."
        subtitle="Peça uma demonstração gratuita e veja como a Agile + Colibri podem garantir o lucro e a sobrevivência da sua hamburgueria."
        buttonText="AGENDAR MINHA DEMONSTRAÇÃO"
      />
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppButton />
    </main>
  )
}