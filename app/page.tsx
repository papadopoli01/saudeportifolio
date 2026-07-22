'use client';

import { motion } from 'motion/react';
import { 
  HeartPulse, 
  Brain, 
  ActivitySquare, 
  Stethoscope, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Leaf,
  MapPin,
  Mail,
  Phone,
  Star
} from 'lucide-react';
import Image from 'next/image';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { staggerChildren: 0.2 }
};

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden selection:bg-sage selection:text-white relative">
      {/* Background ambient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sage/20 blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-gold/15 blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-sage/10 blur-[150px] -z-10 pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between shadow-sm border border-olive/10">
          <div className="flex items-center gap-2">
            <span className="font-display font-light uppercase tracking-[4px] text-sm text-gold">EcoSaúde</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-olive">
            <a href="#especialidades" className="hover:text-sage transition-colors">Especialidades</a>
            <a href="#diferenciais" className="hover:text-sage transition-colors">Diferenciais</a>
            <a href="#depoimentos" className="hover:text-sage transition-colors">Histórias</a>
          </div>
          <a href="#agendamento" className="bg-gold text-olive px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-transparent hover:text-gold border border-gold transition-all">
            Agendar Experiência
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 min-h-screen flex items-center">
        <div className="absolute top-0 left-0 h-full w-full lg:w-5/12 bg-olive rounded-b-[40px] lg:rounded-br-[80px] lg:rounded-bl-none shadow-[20px_0_50px_rgba(0,0,0,0.1)] -z-10" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 text-offwhite py-20"
          >
            <div className="h-[2px] w-[60px] bg-gold mb-8" />
            <h1 className="text-5xl md:text-[68px] font-extralight tracking-tight leading-[1.1] mb-6">
              O cuidado que <span className="italic text-gold">respira</span> inovação.
            </h1>
            <p className="text-lg opacity-80 mb-10 font-light leading-relaxed max-w-sm">
              Um ambiente imersivo onde a tecnologia encontra o acolhimento humano para transformar sua saúde integral.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#agendamento" className="bg-gold text-olive px-10 py-4 rounded-full text-center text-[14px] font-semibold uppercase tracking-widest border border-gold hover:bg-transparent hover:text-gold transition-all">
                Iniciar Tratamento
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-7 relative h-[600px] w-full hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-sage/20 to-gold/20 rounded-[2rem] transform rotate-3" />
            <div className="absolute inset-0 glass rounded-[2rem] overflow-hidden flex items-center justify-center border border-white/50 shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/health/800/1000" 
                alt="Health & Wellness" 
                fill 
                className="object-cover opacity-90 mix-blend-overlay"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-olive/10" />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 right-10 glass px-6 py-4 rounded-2xl flex items-center gap-4 shadow-lg"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-sage">
                  <Star className="w-6 h-6 fill-gold text-gold" />
                </div>
                <div>
                  <p className="font-bold text-olive text-lg">4.9/5</p>
                  <p className="text-xs text-olive/70 font-medium">Avaliação Média</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-10 glass px-6 py-4 rounded-2xl flex items-center gap-4 shadow-lg"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-olive">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-olive text-lg">+5k</p>
                  <p className="text-xs text-olive/70 font-medium">Vidas Transformadas</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Especialidades */}
      <section id="especialidades" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" className="mb-12">
            <h2 className="text-xs uppercase tracking-[2px] text-gold font-bold mb-5">Especialidades Integradas</h2>
            <div className="h-[2px] w-[60px] bg-gold mb-8" />
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {[
              { title: "Odontologia", desc: "Reabilitação estética e funcional com tecnologia 3D avançada." },
              { title: "Psicologia", desc: "Abordagem integrativa focada no equilíbrio emocional e mental." },
              { title: "Fisioterapia", desc: "Movimento e recuperação através de protocolos biomecânicos." },
              { title: "Bem-Estar", desc: "Nutrição e práticas que elevam sua longevidade e performance." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="glass p-8 rounded-3xl flex flex-col gap-3 transition-all duration-300 hover:shadow-lg"
              >
                <h3 className="text-lg font-medium text-olive">{item.title}</h3>
                <p className="text-[13px] opacity-70 leading-[1.4] text-olive">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Diferenciais Interativos */}
      <section id="diferenciais" className="py-24 px-6 relative z-10 bg-olive text-offwhite mx-4 lg:mx-8 rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-sage opacity-5 rounded-full z-[1] blur-[80px] pointer-events-none" />
        <div className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-[12px] uppercase tracking-[8px] opacity-30 font-bold whitespace-nowrap hidden lg:block z-0 pointer-events-none">
          ESTHETICS • HEALTH • WELLNESS
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView">
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-[56px] font-extralight tracking-tight leading-[1.1] mb-6">Por que somos <span className="italic text-gold">diferentes?</span></motion.h2>
            <motion.p variants={fadeInUp} className="text-offwhite/70 text-lg mb-10 max-w-lg font-light">
              Rompemos com o padrão frio e engessado das clínicas tradicionais. Criamos um espaço onde você se sente acolhido desde o primeiro momento.
            </motion.p>
            
            <div className="space-y-6">
              {[
                { title: "Tecnologia de Ponta", desc: "Equipamentos de última geração para diagnósticos precisos e tratamentos minimamente invasivos.", icon: Sparkles },
                { title: "Atendimento Humanizado", desc: "Tempo de consulta estendido. Aqui, ouvimos sua história antes de qualquer prescrição.", icon: HeartPulse },
                { title: "Ambiente Imersivo", desc: "Design biofílico, aromaterapia e cromoterapia nas salas de espera para reduzir a ansiedade.", icon: ShieldCheck }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex gap-6 items-start glass-dark p-6 rounded-2xl border-transparent hover:border-gold/30 transition-colors">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-gold">{item.title}</h4>
                    <p className="text-offwhite/80 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] rounded-3xl overflow-hidden"
          >
            <Image 
              src="https://picsum.photos/seed/clinic/800/1000" 
              alt="Ambiente da Clínica" 
              fill 
              className="object-cover mix-blend-luminosity opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-olive via-olive/40 to-transparent" />
            <div className="absolute bottom-10 left-10 right-10">
              <div className="glass-dark p-6 rounded-2xl backdrop-blur-xl border border-white/10">
                <p className="text-lg italic font-light text-offwhite/90">&quot;O ambiente não parece uma clínica. Sinto como se estivesse em um spa voltado para a minha saúde integral.&quot;</p>
                <p className="mt-4 font-bold text-gold">— Experiência de nossos pacientes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 px-6 relative z-10">
         <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" className="mb-12">
            <h2 className="text-xs uppercase tracking-[2px] text-gold font-bold mb-5">Histórias que inspiram</h2>
            <div className="h-[2px] w-[60px] bg-gold mb-8" />
          </motion.div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              { name: "Mariana S.", role: "Paciente Psicologia", text: "Encontrei um espaço seguro onde realmente me senti ouvida. A abordagem integrativa mudou minha forma de lidar com a ansiedade." },
              { name: "Carlos T.", role: "Paciente Odontologia", text: "Sempre tive pânico de dentista. O ambiente calmo e a tecnologia indolor me fizeram sorrir com confiança novamente." },
              { name: "Juliana M.", role: "Paciente Fisioterapia", text: "Após meses de dor nas costas, o tratamento personalizado com equipamentos modernos me devolveu a qualidade de vida em semanas." },
              { name: "Rafael C.", role: "Check-up Integrativo", text: "A facilidade de fazer exames, passar pela nutrição e cardiologia no mesmo ambiente, com profissionais que conversam entre si, é surreal." },
              { name: "Beatriz L.", role: "Paciente Odontologia", text: "O cuidado estético aliado à saúde funcional. O resultado das minhas lentes de contato superou qualquer expectativa." },
              { name: "Fernando D.", role: "Acompanhamento Contínuo", text: "Não me sinto apenas um número. A equipe médica realmente lembra da minha história a cada retorno." },
            ].map((dep, i) => (
               <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass p-8 rounded-3xl break-inside-avoid shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
              >
                <div className="flex gap-1 mb-2 text-gold">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-olive opacity-80 text-[13px] italic mb-4 leading-relaxed">&quot;{dep.text}&quot;</p>
                <div>
                  <p className="font-medium text-olive text-[14px]">{dep.name}</p>
                  <p className="text-[10px] text-gold font-bold uppercase tracking-widest mt-1">{dep.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
         </div>
      </section>

      {/* Agendamento & Footer */}
      <footer id="agendamento" className="bg-offwhite pt-24 pb-10 px-6 text-olive relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 mb-20 border-b border-olive/10 pb-20">
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView">
              <h2 className="text-4xl md:text-[56px] font-extralight tracking-tight leading-[1.1] mb-6 text-olive">Pronto para priorizar<br/><span className="italic text-gold">você?</span></h2>
              <p className="text-olive/70 text-lg mb-8 max-w-md font-light">Deixe seus dados e nossa equipe de acolhimento entrará em contato em até 15 minutos para agendar seu momento.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                     <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <p className="text-olive font-medium text-sm">+55 (11) 99999-9999</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                     <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <p className="text-olive font-medium text-sm">Av. Bem-Estar Integrativo, 1000 - Jardins, SP</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
                     <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <p className="text-olive font-medium text-sm">acolhimento@ecosaude.com.br</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-[32px] border border-gold"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gold block">Nome Completo</label>
                    <input type="text" className="w-full border-none border-b border-gray-300 bg-transparent py-2 text-olive outline-none focus:border-gold transition-colors text-sm" placeholder="Como podemos te chamar?" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gold block">WhatsApp</label>
                    <input type="tel" className="w-full border-none border-b border-gray-300 bg-transparent py-2 text-olive outline-none focus:border-gold transition-colors text-sm" placeholder="(11) 90000-0000" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold block">Área de Interesse</label>
                  <select className="w-full border-none border-b border-gray-300 bg-transparent py-2 text-olive outline-none focus:border-gold transition-colors appearance-none cursor-pointer text-sm">
                    <option value="">Qual especialidade busca?</option>
                    <option value="odontologia">Odontologia</option>
                    <option value="psicologia">Psicologia</option>
                    <option value="fisioterapia">Fisioterapia</option>
                    <option value="clinica">Clínica Geral</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold block">Como podemos ajudar?</label>
                  <textarea rows={3} className="w-full border-none border-b border-gray-300 bg-transparent py-2 text-olive outline-none focus:border-gold transition-colors resize-none text-sm" placeholder="Conte um pouco sobre o que você busca..."></textarea>
                </div>
                <div className="flex justify-end mt-4">
                  <button type="submit" className="w-16 h-16 bg-olive rounded-full flex items-center justify-center text-gold cursor-pointer hover:scale-105 transition-transform shadow-lg border border-gold/30">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
          
          <div className="flex justify-between items-center border-t border-olive/10 pt-5">
            <p className="text-[12px] opacity-50 text-olive">
              &copy; {new Date().getFullYear()} EcoSaúde. Todos os direitos reservados.
            </p>
            <div className="flex gap-5 text-[12px] font-bold uppercase tracking-widest text-olive">
              <span className="cursor-pointer hover:text-gold transition-colors">INSTAGRAM</span>
              <span className="cursor-pointer hover:text-gold transition-colors">LINKEDIN</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
