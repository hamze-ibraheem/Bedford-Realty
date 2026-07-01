/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, FormEvent, useState } from 'react';
import { 
  Phone, 
  Search, 
  MapPin, 
  Key, 
  Star, 
  Users, 
  Zap, 
  HeartHandshake, 
  Building2, 
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const contactRef = useRef<HTMLElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      setTimeout(() => setFormSuccess(false), 3000);
    }, 1000);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-gold selection:text-white">
      {/* --- Navbar --- */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-blue">
            <Building2 className="w-8 h-8 text-brand-gold" />
            <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">Bedford Realty USA</span>
            <span className="font-serif font-bold text-xl tracking-tight sm:hidden">Bedford Realty</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+15551234567" className="hidden md:flex items-center gap-2 text-brand-blue font-medium hover:text-brand-gold transition-colors">
              <Phone className="w-4 h-4" />
              <span>(555) 123-4567</span>
            </a>
            <button 
              onClick={scrollToContact}
              className="bg-brand-blue hover:bg-black text-white px-5 py-2 rounded-md font-medium transition-colors shadow-sm"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative bg-brand-blue text-white py-24 sm:py-32 lg:py-40 overflow-hidden isolate">
        {/* Premium Real Estate Background Image */}
        <div className="absolute inset-0 -z-20">
          <img 
            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1920&q=80"
            alt="Stunning luxury apartment interior background"
            className="w-full h-full object-cover select-none pointer-events-none brightness-[0.7] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Sophisticated gradient overlay for guaranteed text legibility */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-blue/95 via-brand-blue/85 to-[#111c34]/95 max-lg:bg-gradient-to-b max-lg:from-brand-blue/95 max-lg:to-[#111c34]/95" />
        {/* Abstract subtle grid pattern overlay */}
        <div className="absolute inset-0 -z-10 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline and Call-To-Action */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                  Find Your Perfect <br/><span className="text-brand-gold italic">Apartment</span> Fast
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
                  We're a family-owned team dedicated to making your rental search simple, fast, and completely stress-free. Move into a home you love.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button 
                    onClick={scrollToContact}
                    className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-semibold px-8 py-4 rounded-md shadow-lg transform transition active:scale-95 text-lg"
                  >
                    Find Your Apartment
                  </button>
                  <a 
                    href="tel:+15551234567"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-md font-medium transition-colors text-lg backdrop-blur-sm"
                  >
                    <Phone className="w-5 h-5" />
                    Call Us Now
                  </a>
                </div>
              </motion.div>

              {/* Trust Badges */}
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-12"
              >
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-300 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                  Family Owned
                </div>
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-300 font-medium">
                  <Zap className="w-5 h-5 text-brand-gold" />
                  Fast Process
                </div>
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-300 font-medium">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                  Local Experts
                </div>
              </motion.div>
            </div>

            {/* Right Column: Hero Real Estate Showcase Image */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="relative rounded-2xl overflow-hidden border-4 border-brand-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.3)] w-full max-w-md lg:max-w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
                  alt="Beautiful modern apartment building exterior under soft golden hour light"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-brand-blue/80 backdrop-blur-sm p-4 rounded-lg border border-white/10 text-xs sm:text-sm text-gray-200">
                  <div className="font-serif font-semibold text-brand-gold mb-0.5 text-base">Bedford Realty USA</div>
                  Connecting renters with premier apartment communities since 2012.
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold text-brand-blue mb-4">Why Rent With Bedford?</h2>
            <p className="text-gray-600 text-lg">We provide a personal touch that large corporate brokerages simply can't match.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <HeartHandshake className="w-8 h-8 text-brand-gold" />,
                title: "Personal Touch",
                description: "As a family-owned business, we treat you like family. We listen carefully to what you actually want."
              },
              {
                icon: <Zap className="w-8 h-8 text-brand-gold" />,
                title: "Fast & Efficient",
                description: "We hate red tape. We have a passion to get anything you need done ASAP so you can move in sooner."
              },
              {
                icon: <Users className="w-8 h-8 text-brand-gold" />,
                title: "Down-To-Earth Agents",
                description: "No pushy sales tactics. Work with approachable agents like Beatriz who move the process along smoothly."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group leading-relaxed"
              >
                <div className="w-16 h-16 bg-brand-blue/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-brand-blue mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- How It Works --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold text-brand-blue mb-4">Three Steps To Your New Home</h2>
            <p className="text-gray-600 text-lg">We've removed the stress from the apartment hunt.</p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-100" />
            
            <div className="grid md:grid-cols-3 gap-12 relative z-10">
              {[
                { step: "01", icon: <Search className="w-6 h-6 text-brand-blue" />, title: "Browse & Connect", desc: "Tell us exactly what you need, your budget, and preferred neighborhoods." },
                { step: "02", icon: <Users className="w-6 h-6 text-brand-blue" />, title: "Meet Your Agent", desc: "Tour the best properties available that match your strict criteria." },
                { step: "03", icon: <Key className="w-6 h-6 text-brand-blue" />, title: "Sign & Move In", desc: "We handle the paperwork efficiently so you can get your keys fast." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-24 h-24 bg-white rounded-full border-4 border-brand-gold flex flex-col items-center justify-center mb-6 shadow-sm relative">
                    <span className="text-brand-blue font-bold font-serif -mb-1">{item.step}</span>
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-brand-blue mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <button 
                onClick={scrollToContact}
                className="bg-brand-blue hover:bg-black text-white px-8 py-3 rounded-md font-medium transition-colors shadow-sm"
              >
                Start Step 01 Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="relative py-24 bg-brand-blue text-white overflow-hidden isolate">
        {/* Premium Real Estate Background Image */}
        <div className="absolute inset-0 -z-20">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
            alt="Stunning modern skyscraper glass and steel exterior reflecting the warm sun"
            className="w-full h-full object-cover select-none pointer-events-none brightness-[0.5] contrast-[1.1]"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Sophisticated gradient overlay for text readability and elegance */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-blue/95 via-brand-blue/90 to-[#0f172a]/95" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">Highly Recommended</h2>
            <p className="text-gray-300 text-lg">Don't take our word for it. Here is what our long-term clients have to say.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Worked with Beatriz to find and sign an apartment — down-to-earth, helpful, and moved the process along quickly. Easiest apartment hunt ever.",
                author: "Celena F."
              },
              {
                text: "Family-owned business with a passion to get anything you need done ASAP. Highly recommended.",
                author: "Pedro P."
              },
              {
                text: "Found my apartment through them years ago. They are great and always look out for their clients.",
                author: "Leton Y."
              }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#243559] p-8 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6 text-brand-gold">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-gray-200 text-lg leading-relaxed mb-8 italic">"{review.text}"</p>
                </div>
                <div className="font-serif font-bold text-white border-t border-white/10 pt-4 flex items-center justify-between">
                  <span>{review.author}</span>
                  <CheckCircle2 className="w-4 h-4 text-brand-gold opacity-50" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Form Section --- */}
      <section ref={contactRef} className="py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
            
            {/* Left side: Copy */}
            <div className="bg-brand-blue text-white p-12 lg:w-5/12 flex flex-col justify-center relative overflow-hidden">
               {/* Pattern overlay */}
              <div className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }} />
              
              <div className="relative z-10">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">Tell us what you're looking for.</h2>
                <p className="text-xl text-brand-gold font-medium mb-6">We'll handle the rest.</p>
                <p className="text-gray-300 leading-relaxed mb-10">
                  Whether you need a spacious family home or a cozy studio downtown, our team is ready to secure the perfect lease for you.
                </p>
                
                <div className="bg-white/10 border border-white/20 p-6 rounded-lg backdrop-blur-sm">
                  <div className="flex items-center gap-3 text-brand-gold mb-2">
                    <Zap className="w-6 h-6" />
                    <span className="font-bold text-lg">Listings go fast!</span>
                  </div>
                  <p className="text-gray-200 text-sm">Reach out today to secure your tour before the best units are taken off the market.</p>
                </div>
              </div>
            </div>

            {/* Right side: Form */}
            <div className="p-8 sm:p-12 lg:w-7/12">
              {formSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-brand-blue mb-3">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for reaching out. An agent will contact you shortly.</p>
                  <button 
                    onClick={() => setFormSuccess(false)}
                    className="mt-8 text-brand-blue font-medium hover:text-brand-gold transition-colors underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
                      <input 
                        type="text" id="name" required
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-shadow outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
                      <input 
                        type="tel" id="phone" required
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-shadow outline-none"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
                    <input 
                      type="email" id="email" required
                      className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-shadow outline-none"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-semibold text-gray-700">How can we help you?</label>
                    <textarea 
                      id="message" rows={4} required
                      className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-shadow outline-none resize-none"
                      placeholder="I am looking for a 2-bedroom apartment..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-brand-blue hover:bg-black disabled:bg-gray-400 text-white font-bold text-lg py-4 rounded-md transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-[#0f172a] text-gray-400 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-white mb-2">
                <Building2 className="w-6 h-6 text-brand-gold" />
                <span className="font-serif font-bold text-xl tracking-tight">Bedford Realty USA Corp</span>
              </div>
              <p className="text-sm">Making apartment hunting easy and stress-free.</p>
            </div>
            <div className="flex flex-col sm:items-end gap-1 text-sm">
              <a href="tel:+15551234567" className="hover:text-white transition-colors block">(555) 123-4567</a>
              <p>123 Bedford Ave, New York, NY 10001</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-sm text-center">
            &copy; {new Date().getFullYear()} Bedford Realty USA Corp. All rights reserved.
          </div>
        </div>
      </footer>

      {/* --- Floating Action Button --- */}
      <a 
        href="https://auroraadv.co/?tab=wizard"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-28 h-28 bg-brand-gold hover:bg-brand-gold-hover text-brand-blue font-bold text-center flex items-center justify-center rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1 transition-all z-50 p-3 text-[13px] leading-tight border-2 border-white"
      >
        Get this website for only $999
      </a>
    </div>
  );
}

