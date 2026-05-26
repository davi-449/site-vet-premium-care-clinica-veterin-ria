/** @jsxImportSource react */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Stethoscope, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Star, 
  Menu, 
  X, 
  ChevronRight,
  UserCheck,
  Zap,
  Award,
  type LucideIcon
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Avaliações', href: '#avaliacoes' },
    { name: 'Localização', href: '#contato' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Heart className="text-white w-6 h-6" fill="currentColor" />
          </div>
          <span className={`text-xl font-heading font-bold tracking-tight ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
            Vet Premium <span className="text-primary-light">Care</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-primary ${isScrolled ? 'text-slate' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5511982749491" 
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-primary/30"
          >
            Agendar Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? 'text-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate font-medium text-lg border-b border-slate/10 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5511982749491" 
              className="bg-primary text-white text-center py-3 rounded-xl font-bold mt-2"
            >
              Agendar via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-hero-pattern bg-cover bg-center">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Star className="text-secondary w-4 h-4" fill="currentColor" />
              <span className="text-white text-xs font-bold tracking-wider uppercase">
                A Clínica #1 de Pirituba • 5.0 Google Rating
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading text-white leading-tight mb-6">
              Excelência e Cuidado que o Seu <span className="text-primary-light">Pet Merece.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-2xl">
              Na Vet Premium Care, combinamos tecnologia de ponta com um atendimento humanizado e exclusivo. Oferecemos o que há de melhor na medicina veterinária para garantir a saúde e felicidade do seu melhor amigo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/5511982749491"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-2xl"
              >
                <MessageCircle size={24} />
                Agendar Consulta
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#especialidades"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center"
              >
                Ver Especialidades
              </motion.a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-primary bg-slate/20 flex items-center justify-center overflow-hidden">
                    <img src={`https://placehold.co/100x100/0F766E/FAFAFA?text=User${i}`} alt="Client" />
                  </div>
                ))}
              </div>
              <div className="text-white">
                <p className="font-bold text-lg">500+ Pets Atendidos</p>
                <div className="flex text-secondary items-center gap-1">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <span className="text-white/80 text-xs ml-1">(29 Avaliações Reais)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard = ({ icon: Icon, title, description, delay }: FeatureCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-white p-8 rounded-3xl border border-slate/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
  >
    <div className="bg-primary/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
      <Icon className="text-primary w-8 h-8" />
    </div>
    <h3 className="text-2xl font-heading text-charcoal mb-4">{title}</h3>
    <p className="text-slate leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  const services = [
    {
      icon: Stethoscope,
      title: "Medicina Preventiva",
      description: "Check-ups detalhados, protocolos de vacinação personalizados e orientações nutricionais para uma vida longa."
    },
    {
      icon: Zap,
      title: "Diagnóstico Rápido",
      description: "Laboratório próprio e equipamentos de imagem de alta resolução para diagnósticos precisos em tempo recorde."
    },
    {
      icon: Award,
      title: "Cirurgias Especializadas",
      description: "Centro cirúrgico moderno equipado com monitorização avançada e equipe de anestesiologia dedicada."
    },
    {
      icon: Heart,
      title: "Odontologia Pet",
      description: "Tratamentos completos para saúde bucal, prevenindo doenças sistêmicas e garantindo o bem-estar do seu pet."
    }
  ];

  return (
    <section id="especialidades" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Nossas Especialidades</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-charcoal mb-6">Tratamento Completo para Quem Você Ama</h3>
          <p className="text-lg text-slate leading-relaxed">
            Oferecemos uma gama completa de serviços veterinários, desde o cuidado preventivo até intervenções complexas, sempre com o padrão Premium.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FeatureCard key={index} {...service} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560" 
                alt="Clínica Veterinária Premium" 
                className="w-full h-[600px] object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-primary text-white p-10 rounded-[2rem] shadow-xl z-20 hidden md:block">
              <div className="text-4xl font-bold mb-1">Rating 5.0</div>
              <div className="text-primary-light font-medium tracking-widest uppercase text-sm">Satisfação Garantida</div>
            </div>
            {/* Accent Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Por que nos escolher?</h2>
            <h3 className="text-4xl md:text-5xl font-heading text-charcoal mb-8 leading-tight">
              A Vet Premium Care redefine o cuidado veterinário em <span className="text-primary">Pirituba</span>.
            </h3>
            
            <p className="text-lg text-slate mb-10 leading-relaxed">
              Nossa missão é simples: oferecer o mesmo nível de cuidado e tecnologia que gostaríamos para nossos próprios familiares. Localizada no coração da Vila Pirituba, nossa clínica foi projetada para ser um ambiente acolhedor, livre de estresse tanto para o tutor quanto para o animal.
            </p>

            <div className="space-y-6">
              {[
                { icon: ShieldCheck, text: "Profissionais altamente qualificados e em constante atualização." },
                { icon: Clock, text: "Atendimento ágil e focado no conforto do paciente." },
                { icon: UserCheck, text: "Atendimento personalizado para cada espécie e temperamento." }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <item.icon className="text-primary w-6 h-6" />
                  </div>
                  <span className="text-charcoal font-medium text-lg">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a 
                href="https://wa.me/5511982749491"
                className="inline-flex items-center gap-2 text-primary font-bold text-lg group"
              >
                Conheça nossa história completa
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Mariana Silva",
      role: "Tutora do Thor (Golden Retriever)",
      text: "Atendimento impecável! Nunca vi uma clínica tão limpa e profissionais tão carinhosos. O Thor se sente em casa.",
      stars: 5
    },
    {
      name: "Roberto Almeida",
      role: "Tutor da Mia (Siamesa)",
      text: "O diagnóstico da Mia foi certeiro. Outras clínicas não descobriam o problema, mas na Vet Premium cuidaram dela perfeitamente.",
      stars: 5
    },
    {
      name: "Ana Beatriz",
      role: "Tutora do Bento (Pug)",
      text: "A melhor clínica de Pirituba sem dúvidas. Do agendamento à consulta, tudo funciona de forma premium.",
      stars: 5
    }
  ];

  return (
    <section id="avaliacoes" className="py-24 bg-charcoal text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary-light font-bold tracking-widest uppercase text-sm mb-3">O Que Dizem Nossos Clientes</h2>
          <h3 className="text-4xl md:text-5xl font-heading mb-6">Confiança Construída com Cuidado</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl"
            >
              <div className="flex text-secondary mb-6">
                {[...Array(rev.stars)].map((_, s) => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-lg italic text-white/80 mb-8 leading-relaxed">"{rev.text}"</p>
              <div>
                <p className="font-bold text-xl">{rev.name}</p>
                <p className="text-primary-light text-sm">{rev.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white/10 px-6 py-3 rounded-full">
            <span className="font-bold">Avaliado com 5/5 estrelas no Google</span>
            <div className="flex gap-1 text-secondary">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-primary rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 text-white">
            <h2 className="text-primary-light font-bold tracking-widest uppercase text-sm mb-6">Entre em Contato</h2>
            <h3 className="text-4xl md:text-5xl font-heading mb-10 leading-tight">Estamos prontos para receber você e seu pet.</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-white/10 p-3 rounded-xl">
                  <MapPin className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-xl mb-1">Nossa Localização</p>
                  <p className="text-white/80">Av. Mutinga, 902 - Vila Pirituba, São Paulo - SP, 05110-000</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-white/10 p-3 rounded-xl">
                  <Phone className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-xl mb-1">Telefone & WhatsApp</p>
                  <p className="text-white/80">(11) 98274-9491</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-white/10 p-3 rounded-xl">
                  <Clock className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-xl mb-1">Horário de Atendimento</p>
                  <p className="text-white/80">Segunda a Sexta: 08:00 - 20:00<br />Sábado: 08:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a 
                href="https://wa.me/5511982749491"
                className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-light hover:text-white transition-all shadow-xl"
              >
                Conversar no WhatsApp
              </a>
              <a 
                href="https://maps.app.goo.gl/YourMapLink" 
                target="_blank"
                rel="noreferrer"
                className="bg-primary-dark text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                Ver no Google Maps
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 min-h-[400px] bg-slate/10 relative">
            {/* Embedded Google Map or Placeholder */}
            <div className="absolute inset-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-700">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.39089069695!2d-46.73554!3d-23.487148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef99684c98c0d%3A0x1c1e54c86e685f0c!2sAv.%20Mutinga%2C%20902%20-%20Vila%20Pirituba%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2005110-000!5e0!3m2!1spt-BR!2sbr!4v1711111111111!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Heart className="text-white w-5 h-5" fill="currentColor" />
            </div>
            <span className="text-xl font-heading font-bold tracking-tight text-charcoal">
              Vet Premium <span className="text-primary">Care</span>
            </span>
          </div>

          <p className="text-slate text-sm">
            © {new Date().getFullYear()} Vet Premium Care. Todos os direitos reservados.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-slate hover:text-primary transition-colors text-sm font-medium">Privacidade</a>
            <a href="#" className="text-slate hover:text-primary transition-colors text-sm font-medium">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => (
  <motion.a
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    href="https://wa.me/5511982749491"
    className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-5 rounded-full shadow-2xl flex items-center justify-center group"
    aria-label="Contato via WhatsApp"
  >
    <MessageCircle size={32} />
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-bold whitespace-nowrap">
      Falar no WhatsApp
    </span>
  </motion.a>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
