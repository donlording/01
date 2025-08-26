import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Heart, Leaf, BookOpen, Star, Copyright, Mail, MessageCircle, Sparkles } from "lucide-react";

const FeatureItem = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="mb-4 text-primary">{icon}</div>
    <h3 className="font-headline text-2xl mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600">{children}</p>
  </div>
);

const TestimonialCard = ({ name, testimonial }: { name: string, testimonial: string }) => (
  <Card className="bg-white/60 shadow-lg border-primary/20 transform hover:-translate-y-2 transition-transform duration-300">
    <CardHeader>
      <div className="flex items-center">
        <Avatar className="mr-4 h-12 w-12">
          <AvatarFallback className="bg-primary/50 text-primary-foreground">{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-lg text-gray-800">{name}</CardTitle>
          <div className="flex text-yellow-400">
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
            <Star className="w-5 h-5 fill-current" />
          </div>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <p className="italic text-gray-700">"{testimonial}"</p>
    </CardContent>
  </Card>
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative text-center py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://i.postimg.cc/50mf1MK0/Chat-GPT-Image-Aug-26-2025-07-56-42-AM.png"
              alt="Bolo de fundo"
              layout="fill"
              objectFit="cover"
              className="opacity-20"
              data-ai-hint="cake background"
            />
            <div className="absolute inset-0 bg-accent/40"></div>
          </div>
          <div className="relative z-10">
            <h1 className="font-headline text-4xl md:text-6xl mb-4 text-gray-900">
              Pasteles Sin Gluten para Disfrutar Sin Culpa
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-gray-700">
              Recibe nuestro exclusivo libro de recetas para disfrutar de pasteles deliciosos y saludables, ¡sin comprometerte con la culpa!
            </p>
            <Link href="https://pay.hotmart.com/N101068390H">
                <Button size="lg" className="bg-[#E5739D] hover:bg-[#D46A90] text-white font-bold text-lg shadow-lg transform hover:scale-105 transition-transform duration-300 px-8 py-6">
                Descargar mi copia
                </Button>
            </Link>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto grid md:grid-cols-3 gap-8">
            <FeatureItem icon={<Leaf size={48} />} title="Ingredientes Puros">
              Recetas Sin Gluten, Sin Lactosa, Sin Conservantes.
            </FeatureItem>
            <FeatureItem icon={<Heart size={48} />} title="Sabores Increíbles">
              Fáciles de hacer en casa, ¡perfectos para cualquier ocasión!
            </FeatureItem>
            <FeatureItem icon={<BookOpen size={48} />} title="Fácil y Delicioso">
              Accede a recetas fáciles para disfrutar de la repostería saludable.
            </FeatureItem>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center">
                    <Image
                        src="https://i.postimg.cc/rmZhyyC1/Chat-GPT-Image-Jul-16-2025-07-15-54-AM.png"
                        alt="Deliciosos pasteles caseros sin gluten"
                        width={600}
                        height={400}
                        className="rounded-lg shadow-2xl"
                        data-ai-hint="homemade cakes"
                    />
                </div>
                <div className="text-center md:text-left">
                    <h2 className="font-headline text-3xl md:text-4xl mb-6 text-gray-800">Tu Guía para Pasteles Celestiales</h2>
                    <p className="mb-4 text-gray-600">
                        Nuestro libro "Pasteles Sin Gluten" es más que una simple colección de recetas. Es una invitación a redescubrir el placer de hornear y comer postres sin preocuparte por ingredientes que no te sientan bien. 
                    </p>
                    <p className="text-gray-600">
                        Cada página está llena de instrucciones paso a paso, fotos inspiradoras y consejos de la autora para garantizar que tus creaciones sean un éxito rotundo.
                    </p>
                </div>
            </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-4xl mb-12 text-gray-800">Lo que dicen nuestros clientes</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TestimonialCard name="Ana S." testimonial="¡Me encanta este libro! Las recetas son fáciles y deliciosas, definitivamente lo recomiendo." />
              <TestimonialCard name="Carlos M." testimonial="Finalmente puedo comer pastel de chocolate sin sentirme mal. ¡Las recetas son un salvavidas para mí!" />
              <TestimonialCard name="Luisa P." testimonial="Compré el libro sin muchas expectativas y me sorprendió. La calidad de las recetas es increíble. ¡Gracias!" />
            </div>
          </div>
        </section>
        
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-2xl">
            <div style={{padding:'177.78% 0 0 0',position:'relative'}}>
                <iframe 
                    src="https://player.vimeo.com/video/1113255244?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                    style={{position:'absolute',top:0,left:0,width:'100%',height:'100%'}} 
                    title="VSL BOLO C LEGENDA">
                </iframe>
            </div>
            <Script src="https://player.vimeo.com/api/player.js" />

            <Card className="bg-white/80 border-2 border-primary shadow-2xl overflow-hidden mt-8">
                <CardHeader className="text-center p-6 bg-primary/20">
                    <Sparkles className="mx-auto h-12 w-12 text-primary" />
                    <h2 className="font-headline text-3xl md:text-4xl text-gray-800 mt-2">¡Oferta Especial por Tiempo Limitado!</h2>
                </CardHeader>
                <CardContent className="p-8 text-center">
                    <p className="text-2xl text-gray-500 line-through">De $10</p>
                    <p className="font-headline text-6xl font-bold text-[#E5739D] my-2">Por solo $5</p>
                    <p className="text-gray-600 mb-6">Consigue tu libro de recetas con un 50% de descuento. ¡No te lo pierdas!</p>
                    <Link href="https://pay.hotmart.com/N101068390H">
                        <Button size="lg" className="bg-[#E5739D] hover:bg-[#D46A90] text-white font-bold text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 px-10 py-6 w-full">
                            ¡Quiero mi E-book AHORA!
                        </Button>
                    </Link>
                </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-16 px-4 bg-accent/40 text-center">
          <div className="container mx-auto">
            <h2 className="font-headline text-3xl md:text-4xl mb-4 text-gray-800">Recíbelo al Instante</h2>
            <div className="flex justify-center items-center gap-4 mb-4 text-primary">
                <Mail size={32} />
                <MessageCircle size={32} />
            </div>
            <p className="text-lg max-w-3xl mx-auto text-gray-700">
              Recibe tu copia instantáneamente por correo electrónico o WhatsApp después de realizar el pago. ¡Fácil y rápido!
            </p>
          </div>
        </section>
        
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="font-headline text-3xl md:text-4xl text-center mb-8 text-gray-800">Preguntas Frecuentes</h2>
            <Accordion type="single" collapsible className="w-full bg-white p-6 rounded-lg shadow-md">
              <AccordionItem value="item-1">
                <AccordionTrigger className="font-headline text-lg text-left hover:no-underline">¿Los ingredientes son caros?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  No, los ingredientes son simples y fáciles de conseguir en cualquier supermercado. Fomentamos el uso de productos naturales y accesibles.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="font-headline text-lg text-left hover:no-underline">¿Las recetas realmente saben bien?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  ¡Absolutamente! Las recetas han sido probadas y perfeccionadas para ser tan deliciosas como sus versiones tradicionales. ¡Te sorprenderás!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="font-headline text-lg text-left hover:no-underline">¿Necesito experiencia en la cocina?</AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  No, para nada. Las instrucciones son claras y detalladas, perfectas para principiantes y también para cocineros más experimentados que buscan opciones saludables.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
        
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto text-center flex flex-col items-center">
            <ShieldCheck size={56} className="text-green-500 mb-4" />
            <h2 className="font-headline text-3xl md:text-4xl mb-4 text-gray-800">Garantía de Satisfacción Total</h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600">
              Tu satisfacción es nuestra prioridad. Si por alguna razón no quedas completamente satisfecho con nuestro libro de recetas, puedes solicitar un reembolso completo dentro de los 15 días posteriores a la compra. ¡Compra sin riesgo!
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl">
                <Avatar className="w-32 h-32">
                    <AvatarImage src="https://i.postimg.cc/50mf1MK0/Chat-GPT-Image-Aug-26-2025-07-56-42-AM.png" alt="Autora del libro" data-ai-hint="latina woman" />
                    <AvatarFallback>CD</AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                    <h2 className="font-headline text-2xl mb-2 text-gray-800">Sobre la Autora - Clara Dulce</h2>
                    <p className="italic text-lg text-gray-700">
                    "Soy una apasionada de la cocina saludable, siempre buscando nuevas formas de disfrutar de los pasteles sin culpa. Este libro es el resultado de años de experimentación y amor por la repostería consciente."
                    </p>
                </div>
            </div>
        </section>

        <section className="py-20 px-4 bg-accent/40">
          <div className="container mx-auto text-center">
            <h2 className="font-headline text-3xl md:text-5xl mb-6 text-gray-900">
              Desbloquea los secretos de los Pasteles Sin Gluten
            </h2>
            <Link href="https://pay.hotmart.com/N101068390H">
                <Button size="lg" className="bg-[#E5739D] hover:bg-[#D46A90] text-white font-bold text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 px-10 py-6">
                ¡Haz tu pedido ahora!
                </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center text-gray-400">
            <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-4">
                <a href="#" className="hover:text-white transition-colors">Política de Reembolso</a>
                <a href="#" className="hover:text-white transition-colors">Términos de Uso</a>
                <a href="#" className="hover:text-white transition-colors">Contacto</a>
            </div>
            <div className="flex items-center justify-center text-sm">
                <Copyright size={16} className="mr-2" />
                <p>2024 Sin Culpa Sweets. Todos los derechos reservados.</p>
            </div>
             <p className="text-xs mt-4 max-w-2xl mx-auto">Este sitio no está afiliado a Facebook ni a ninguna entidad de Facebook. Una vez que abandonas Facebook, la responsabilidad no es de ellos sino de nuestro sitio. Hacemos todo lo posible para indicar y mostrar claramente todas las pruebas del producto y utilizamos resultados reales. </p>
        </div>
      </footer>
    </div>
  );
}
