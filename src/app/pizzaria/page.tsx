import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { HeroSegmento, ControleSegmento, CTAFinalSegmento } from '@/templates/SegmentoTemplate'
import ImplantacaoSection from '@/components/ImplantacaoSection'
import ProvaSocialSection from '@/components/ProvaSocialSection'
import { Calculator, Tablet, ShoppingBag } from 'lucide-react'

export default function PizzariaPage() {
  const heroProps = {
    title: "Sua pizzaria está no controle, ou na estatística dos 80% que fecham?",
    subtitle: "8 em cada 10 pizzarias fecham por falta de controle. O Sistema Colibri te dá o controle exato da ficha técnica, custo por pizza e estoque, para você parar de 'pagar para trabalhar' e começar a lucrar de verdade.",
    backgroundImage: "/images/pizzaria/pizzaria-hero-bg.jpg"
  }

  const controleProps = {
    features: [
      {
        icon: Calculator,
        title: "Saiba o custo exato da sua 'Pizza Margherita'",
        description: "Controle o custo de cada ingrediente (200g de massa, 100g de mussarela, 50g de tomate). O Colibri dá baixa automática no estoque a cada venda, baseado na sua ficha técnica.",
        image: "/images/pizzaria/ficha-tecnica-pizzaria.jpg"
      },
      {
        icon: Tablet,
        title: "Comanda que não trava na hora do 'rush'",
        description: "Um PDV rápido (tablet, celular ou computador) que envia o pedido direto para a cozinha (KDS). Menos erros, clientes mais felizes.",
        image: "/images/pizzaria/pdv-pizzaria.jpg"
      },
      {
        icon: ShoppingBag,
        title: "Integração total com iFood e Delivery Próprio",
        description: "Receba pedidos do iFood ou do seu app próprio direto no caixa, sem redigitação. O pedido já entra na fila da cozinha e no controle de estoque.",
        image: "/images/pizzaria/delivery-pizzaria.jpg"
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
        title="Não seja uma estatística. Tome o controle da sua pizzaria."
        subtitle="Peça uma demonstração gratuita e veja como a Agile + Colibri podem garantir o lucro e a sobrevivência da sua pizzaria."
        buttonText="AGENDAR MINHA DEMONSTRAÇÃO"
      />
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppButton />
    </main>
  )
}