'use client';
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Settings, Cpu, Network, LayoutDashboard, Cloud, Server, Shield, Database, Lock, Globe, Box, Terminal, Activity, Zap, Mic, BarChart, Users, Star, MapPin, Mail, Phone, HardDrive, Wifi, ShieldAlert } from 'lucide-react';
import DotField from '../shared/ui/DotField';
import DataGrowthOrbit from '../widgets/DataGrowthOrbit';

function App() {
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Capsule Badge Component
  const SectionBadge = ({ icon: Icon, text }) => (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#155EEF]/10 border border-[#155EEF]/20 text-[#84ADFF] text-[12px] font-medium mb-6">
       <Icon size={14} />
       <span>{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#155EEF] selection:text-white font-sans overflow-x-hidden">
      
      {/* 2. Hero Section */}
      <main className="relative min-h-screen pt-32 pb-32 px-6 flex flex-col justify-center bg-[#001440] overflow-hidden">
        {/* Nuvance Perspective Interactive Background */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#001440]" style={{ perspective: '2000px' }}>
          {/* Floor */}
          <div className="absolute bottom-0 left-0 w-full h-[15%] bg-gradient-to-b from-[#0A0A0A] to-[#0A0A0A] z-10 border-t border-white/5 opacity-80 pointer-events-none"></div>
          
          {/* Angled Wall with Interactive DotField */}
          <div className="absolute top-[-10%] left-[-5%] w-[110%] h-[110%] bg-[#0A0A0A] transform rotateY(10deg) scale(1.05) origin-left">
             <div className="absolute inset-0 w-full h-full">
                <DotField
                  dotRadius={1.5}
                  dotSpacing={14}
                  bulgeStrength={67}
                  glowRadius={300}
                  sparkle={false}
                  waveAmplitude={0}
                  cursorRadius={500}
                  cursorForce={0.1}
                  bulgeOnly
                  gradientFrom="#155EEF"
                  gradientTo="#00A2FF"
                  glowColor="rgba(0, 162, 255, 0.6)"
                />
             </div>
             {/* Dark Vignette to blend into layout */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#001440]/50 to-[#0A0A0A] opacity-90 pointer-events-none"></div>
             <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0A] via-transparent to-transparent opacity-80 pointer-events-none"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto w-full text-center relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-[#155EEF]/20 rounded-2xl flex items-center justify-center border border-[#155EEF]/40 mb-10 shadow-[0_0_30px_rgba(21,94,239,0.3)]">
               <Cpu size={28} className="text-[#84ADFF]" />
            </div>

            <h1 className="text-[48px] md:text-[64px] leading-[1.1] font-medium text-white mb-6">
              Projects | R&D | Trainings
            </h1>
            <p className="text-[#84ADFF] mb-10 text-[18px] leading-[28px] font-normal max-w-2xl mx-auto">
              Technologics Global is India's top R&D facility providing exceptional training in Embedded Systems, PLC, SCADA, IoT, Labview, ETAP and more.
            </p>
            
            <div className="flex gap-4 justify-center">
               <button className="px-8 py-3 bg-white text-black text-[15px] font-medium rounded-lg hover:bg-gray-100 transition-colors">
                 Enquire Now
               </button>
               <button className="px-8 py-3 bg-[#155EEF]/10 border border-[#155EEF]/30 text-white text-[15px] font-medium rounded-lg hover:bg-[#155EEF]/20 transition-colors">
                 Explore Courses
               </button>
            </div>
          </motion.div>
        </div>
      </main>

      {/* 3. Services (3-Step Features List) */}
      <section className="relative z-20 bg-[#0A0A0A] pt-20 pb-32 border-b border-white/5" id="services">
         <div className="max-w-[1200px] mx-auto px-6 text-center">
            
            <SectionBadge icon={Zap} text="Our Services" />
            
            <h2 className="text-[32px] md:text-[40px] leading-[1.2] font-medium text-white mb-20 max-w-2xl mx-auto">
              India's Most Trusted Brand of Turnkey Projects (R&D) Finishing School.
            </h2>

            <div className="grid md:grid-cols-3 gap-8 text-left">
               {[
                 { title: "PROJECTS", desc: "Technologics Global delivers advanced automation projects in industrial systems, smart factories, embedded solutions, and intelligent building management for global clients." },
                 { title: "R&D", desc: "Technologics Global drives innovative R&D projects in embedded systems, industrial IoT, and automation technologies tailored to real-world applications." },
                 { title: "TRAININGS", desc: "Technologics Global offers industry-focused, hands-on training in automation, embedded systems, and smart technologies to build job-ready professionals." }
               ].map((step, i) => (
                 <div key={i} className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group">
                    <h3 className="text-[20px] font-medium text-white mb-4">{step.title}</h3>
                    <p className="text-[15px] leading-[24px] text-[#A1A1AA] mb-12">{step.desc}</p>
                    
                    {/* Minimal internal illustration */}
                    <div className="h-32 border border-white/10 rounded-xl bg-black/50 flex flex-col items-center justify-center gap-4 relative overflow-hidden group-hover:border-[#155EEF]/30 transition-colors">
                       <div className="w-16 h-1 bg-white/20 rounded-full"></div>
                       <div className="w-24 h-1 bg-white/20 rounded-full"></div>
                       <div className="w-12 h-1 bg-white/20 rounded-full"></div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 4. Advanced Courses (Side-by-Side) */}
      <section className="py-32 bg-[#0A0A0A] relative overflow-hidden" id="courses">
        <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          
          <div className="pr-10">
             <SectionBadge icon={Box} text="Advanced Courses" />
             <h2 className="text-[40px] leading-[1.2] font-medium text-white mb-6">
               Leading Technologics <br/> Training Institute
             </h2>
             <p className="text-[#A1A1AA] mb-12 text-[16px] leading-[24px]">
               Our instructors are seasoned professionals with a wealth of knowledge and practical experience in Best Embedded PLC SCADA IOT LabView ETAP Training. Their industry-world insights into the classroom, ensuring you receive industry-relevant education.
             </p>

             <div className="space-y-6">
                {[
                  { title: "EMBEDDED SYSTEMS", active: true },
                  { title: "PLC SCADA DCS", active: false },
                  { title: "AI ML WITH PYTHON", active: false },
                  { title: "BUILDING MANAGEMENT SYSTEMS (BMS)", active: false },
                  { title: "IOT WITH NASSCOM CERTIFICATION", active: false },
                  { title: "JAVA FULL STACK", active: false }
                ].map((item, i) => (
                  <div key={i} className={`pb-6 border-b border-white/10 flex justify-between items-center cursor-pointer ${item.active ? 'text-[#84ADFF]' : 'text-white/60 hover:text-white'}`}>
                     <h4 className="text-[14px] font-semibold tracking-widest uppercase">{item.title}</h4>
                     {item.active && <ArrowRight size={16} />}
                  </div>
                ))}
             </div>
          </div>

          <div className="relative">
             <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#155EEF]/20 to-[#001440] border border-[#155EEF]/30 p-8 flex flex-col justify-center">
                
                {/* Mock UI Box Illustration */}
                <div className="w-full bg-[#0A0A0A] rounded-xl border border-white/10 shadow-2xl p-6 relative">
                   <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded bg-[#155EEF]/20 flex items-center justify-center"><Terminal size={14} className="text-[#84ADFF]" /></div>
                      <div>
                         <div className="text-[14px] font-medium text-white">Embedded Systems</div>
                         <div className="text-[12px] text-white/50">Industry-led curriculum</div>
                      </div>
                   </div>
                   
                   <div className="space-y-3">
                      <div className="w-full h-2 bg-white/5 rounded-full"></div>
                      <div className="w-3/4 h-2 bg-white/5 rounded-full"></div>
                      <div className="w-5/6 h-2 bg-white/5 rounded-full"></div>
                   </div>

                   {/* Floating Voice Node */}
                   <motion.div 
                     animate={{ y: [-5, 5, -5] }}
                     transition={{ duration: 4, repeat: Infinity }}
                     className="absolute -bottom-10 -left-10 bg-white text-black p-4 rounded-xl shadow-xl border border-black/10 flex items-center gap-4"
                   >
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-[13px] font-medium">Hands-on Lab Active...</span>
                      <div className="flex items-center gap-1">
                         <div className="w-1 h-3 bg-black rounded-full"></div>
                         <div className="w-1 h-5 bg-black rounded-full"></div>
                         <div className="w-1 h-2 bg-black rounded-full"></div>
                      </div>
                   </motion.div>
                </div>

             </div>
          </div>

        </div>
      </section>

      {/* 5. Why Technologics (Centered Carousel / Brands) */}
      <section className="py-32 bg-[#0A0A0A] relative text-center border-t border-white/5" id="about">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#155EEF]/10 via-[#0A0A0A] to-[#0A0A0A] pointer-events-none"></div>
         
         <div className="relative z-10 max-w-[1000px] mx-auto px-6">
            <SectionBadge icon={Users} text="Why Technologics?" />
            <h2 className="text-[32px] md:text-[40px] leading-[1.2] font-medium text-white mb-10">
              With years of experience in the industry
            </h2>
            <p className="text-[16px] leading-[26px] text-[#A1A1AA] mb-20 max-w-3xl mx-auto">
               Technologics has earned a stellar reputation for providing top-notch training in technology and automation. Our legacy is built on a foundation of excellence and a commitment to delivering knowledge that transforms careers. Over 20 years in project R&D across Middle East & Asia and are trusted by top brands.
            </p>

            {/* Horizontal Icons Track representing brands */}
            <div className="flex flex-wrap justify-center items-center gap-6 overflow-hidden">
               {['TOYOTA', 'HAL', 'BOSCH', 'L&T', 'WIPRO', 'TCS', 'RELIANCE'].map((brand, i) => (
          <div key={i} className={`flex items-center justify-center px-6 py-4 rounded-xl border ${i === 2 ? 'bg-[#155EEF]/20 border-[#155EEF] shadow-[0_0_30px_rgba(21,94,239,0.4)] text-white' : 'bg-white/5 border-white/10 opacity-50 text-white/70'}`}>
                     <span className="font-bold tracking-widest uppercase text-[12px]">{brand}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Data Growth Orbit Section */}
      <DataGrowthOrbit 
        nodes={[
          { icon: Database, text: "Data volumes double every two years." },
          { icon: Server, text: "Legacy systems struggle to keep up." },
          { icon: ShieldAlert, text: "Security risks increase exponentially." },
          { icon: Network, text: "Seamless integration becomes critical." }
        ]} 
      />

      {/* 6. Projects & Solutions (Grid) */}
      <section className="py-32 bg-[#E1EEFF] text-[#0F172A]" id="training">
         <div className="max-w-[1200px] mx-auto px-6 text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#0F172A] text-[12px] font-medium mb-6">
               <Activity size={14} />
               <span>Solutions</span>
            </div>
            
            <h2 className="text-[40px] leading-[1.2] font-medium mb-16">
              Cutting-Edge Technologies Training <br/> and R&D Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-4 text-left">
               
               {/* Box 1 */}
               <div className="bg-gradient-to-br from-[#00359E] to-[#001D79] p-8 rounded-2xl text-white relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
                  <div className="text-[12px] font-mono opacity-50">[01]</div>
                  <h3 className="text-[24px] font-medium max-w-xs">Embedded Automation</h3>
                  <div className="mt-auto text-[14px] tracking-widest uppercase font-semibold">HARDWARE LEVEL</div>
               </div>

               {/* Box 2 */}
               <div className="bg-white p-8 rounded-2xl border border-black/5 relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
                  <div className="text-[12px] font-mono opacity-50">[02]</div>
                  <h3 className="text-[24px] font-medium max-w-xs">Industrial Automation</h3>
                  <div className="mt-auto text-[14px] tracking-widest uppercase font-semibold text-[#155EEF]">PLC / SCADA</div>
               </div>

               {/* Box 3 */}
               <div className="bg-white p-8 rounded-2xl border border-black/5 relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
                  <div className="text-[12px] font-mono opacity-50">[03]</div>
                  <div className="flex gap-2 mb-4">
                     <span className="px-3 py-1 bg-gray-100 rounded text-[12px]">Smart Factories</span>
                     <span className="px-3 py-1 bg-gray-100 rounded text-[12px]">IoT Integration</span>
                  </div>
                  <h3 className="text-[24px] font-medium mt-auto mb-4">R&D Engineering Solutions</h3>
                  <div className="text-[14px] tracking-widest uppercase font-semibold text-[#155EEF]">INNOVATION</div>
               </div>

               {/* Box 4 */}
               <div className="bg-gradient-to-br from-[#528BFF] to-[#155EEF] p-8 rounded-2xl text-white relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
                  <div className="text-[12px] font-mono opacity-50">[04]</div>
                  <h3 className="text-[24px] font-medium max-w-xs">Intelligent Building Management</h3>
                  <div className="mt-auto text-[14px] tracking-widest uppercase font-semibold">BMS SYSTEMS</div>
               </div>

            </div>
         </div>
      </section>

      {/* 7. Project References (Testimonials style) */}
      <section className="py-32 bg-[#E1EEFF] text-[#0F172A] border-t border-black/5" id="projects">
         <div className="max-w-[1200px] mx-auto px-6 text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 text-[#0F172A] text-[12px] font-medium mb-6">
               <Star size={14} />
               <span>References</span>
            </div>
            
            <h2 className="text-[40px] leading-[1.2] font-medium mb-16">
              International & Domestic <br/> Projects
            </h2>

            <div className="grid lg:grid-cols-[2fr_1fr] gap-4 text-left">
               
               {/* Main Testimonial */}
               <div className="bg-[#002266] rounded-2xl text-white overflow-hidden flex flex-col md:flex-row">
                  <div className="p-10 flex flex-col justify-center flex-1">
                     <div className="w-8 h-8 bg-white/20 rounded mb-8 flex items-center justify-center"><Shield size={16} /></div>
                     <h3 className="text-[24px] leading-[36px] font-medium mb-8">
                       King Khalid Medical City Hospital Complex
                     </h3>
                     <div>
                        <div className="text-[14px] font-bold">Turnkey Execution</div>
                        <div className="text-[12px] text-white/60">BMS & SCADA Implementation</div>
                     </div>
                  </div>
                  <div className="md:w-[250px] bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80)' }}></div>
               </div>

               {/* Stats */}
               <div className="grid grid-rows-2 gap-4">
                  <div className="bg-[#002266] rounded-2xl text-white p-8 flex flex-col justify-center">
                     <div className="text-[36px] font-medium mb-2">20+</div>
                     <div className="text-[14px] text-white/60">Years in Project R&D</div>
                  </div>
                  <div className="bg-[#002266] rounded-2xl text-white p-8 flex flex-col justify-center">
                     <div className="text-[36px] font-medium mb-2">#1</div>
                     <div className="text-[14px] text-white/60">Finishing School in India</div>
                  </div>
               </div>

            </div>
         </div>
      </section>

      {/* 8. Contact Footer */}
      <footer className="bg-[#0A0A0A] py-24 border-t border-white/10" id="contact">
         <div className="max-w-[1200px] mx-auto px-6">
            
            {/* Big Footer CTA */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-24 border-b border-white/10 mb-16">
               
               <div className="flex gap-2">
                  {[...Array(15)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, Math.random() * 60 + 20, 10] }}
                      transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
                      className="w-1 bg-white/20 rounded-full"
                    />
                  ))}
               </div>

               <div className="text-right">
                  <h2 className="text-[32px] md:text-[40px] leading-[1.2] font-medium text-white mb-4">
                    Reach out to us on...
                  </h2>
                  <p className="text-[15px] text-[#A1A1AA] mb-8">Contact us now for Training, Internships, Projects, and R&D.</p>
                  <div className="flex gap-4 justify-end">
                     <button className="px-6 py-2.5 bg-white text-black text-[14px] font-medium rounded-lg hover:bg-gray-200 transition-colors">
                       Enquire About Training
                     </button>
                     <button className="px-6 py-2.5 bg-transparent border border-white/20 text-white text-[14px] font-medium rounded-lg hover:bg-white/10 transition-colors">
                       Enquire About Projects & R&D
                     </button>
                  </div>
               </div>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
               <div className="md:col-span-2">
                  <span className="text-[16px] font-semibold tracking-wide text-white block mb-6">Technologics Global</span>
                  <div className="space-y-4">
                     <div className="flex items-start gap-3 text-[13px] text-white/60">
                        <MapPin size={16} className="text-[#155EEF] shrink-0 mt-0.5" />
                        <p>#033 C, 3rd Cross Rd, near Muneshwara Apartments, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka - 560078</p>
                     </div>
                     <div className="flex items-center gap-3 text-[13px] text-white/60">
                        <Mail size={16} className="text-[#155EEF] shrink-0" />
                        <p>info@technologicsglobal.com</p>
                     </div>
                     <div className="flex items-center gap-3 text-[13px] text-white/60">
                        <Phone size={16} className="text-[#155EEF] shrink-0" />
                        <p>+91 9620427302</p>
                     </div>
                  </div>
               </div>
               
               <div>
                  <h5 className="text-[13px] font-semibold text-white mb-6">Quick Links</h5>
                  <ul className="space-y-3 text-[13px] text-white/50">
                     <li className="hover:text-white cursor-pointer transition-colors">Industrial Automation</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Embedded Systems</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Building Management Systems</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Corporate Training</li>
                  </ul>
               </div>

               <div>
                  <h5 className="text-[13px] font-semibold text-white mb-6">Company</h5>
                  <ul className="space-y-3 text-[13px] text-white/50">
                     <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Bulletin Board</li>
                     <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
                  </ul>
               </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[12px] text-white/30 gap-4">
               <p>Copyright © 2026 TECHNOLOGICS GLOBAL</p>
               <div className="flex gap-4">
                  <span>Privacy Policy</span>
                  <span>Terms & Conditions</span>
               </div>
            </div>
         </div>
      </footer>

    </div>
  );
}

export default App;
