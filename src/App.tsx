/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Wifi, 
  Car, 
  Wind, 
  Coffee, 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  Tv, 
  GlassWater, 
  Calendar, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Menu, 
  X, 
  Check, 
  Info, 
  ArrowRight,
  Maximize2,
  Lock,
  HeartHandshake
} from 'lucide-react';

interface Room {
  id: string;
  name: string;
  tagline: string;
  price: number;
  capacity: string;
  size: string;
  image: string;
  amenities: string[];
  description: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState('suite-conforto');
  const [guestName, setGuestName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [observations, setObservations] = useState('');
  const [roomFilter, setRoomFilter] = useState('todos');
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const rooms: Room[] = [
    {
      id: 'quarto-classico',
      name: 'Quarto Clássico',
      tagline: 'Conforto essencial com total discrição',
      price: 45,
      capacity: '2 Hóspedes',
      size: '28 m²',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Wi-Fi Gratuito', 'Ar Condicionado', 'TV Ecrã Plano', 'Frigobar', 'Garagem Privativa'],
      description: 'Ambiente acolhedor e intimista, ideal para escapadas relaxantes. Decoração sóbria em tons quentes e iluminação regulável.'
    },
    {
      id: 'suite-conforto',
      name: 'Suíte Conforto',
      tagline: 'Espaço superior com comodidades refinadas',
      price: 65,
      capacity: '2 Hóspedes',
      size: '38 m²',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Cama King Size', 'Wi-Fi de Alta Velocidade', 'Ar Condicionado', 'Smart TV 55"', 'Frigobar Premium', 'Garagem Privativa'],
      description: 'Equipada com mobiliário contemporâneo, zona de estar privativa e apontamentos de luxo para uma experiência inesquecível.'
    },
    {
      id: 'suite-jardim',
      name: 'Suíte Jardim',
      tagline: 'Luz natural e pátio exterior privativo',
      price: 85,
      capacity: '2-3 Hóspedes',
      size: '48 m²',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Pátio Exterior', 'Cama King Size', 'Wi-Fi Rápido', 'Ar Condicionado', 'Frigobar VIP', 'Garagem Box Privativa'],
      description: 'Uma suíte exclusiva que combina o requinte interior com um agradável pátio ajardinado e reservado, perfeito para momentos de serenidade.'
    },
    {
      id: 'suite-premium',
      name: 'Suíte Premium',
      tagline: 'O expoente máximo de luxo, espaço e exclusividade',
      price: 120,
      capacity: '2-4 Hóspedes',
      size: '65 m²',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Jacuzzi Privativo', 'Sala de Estar', 'Cama King Size', 'Smart TV 65"', 'Frigobar Gourmet', 'Garagem Box Fechada', 'Check-in VIP'],
      description: 'A nossa suíte insignia. Dispõe de banheira de hidromassagem, amplo espaço decorado com sofisticação e máxima privacidade desde a entrada.'
    }
  ];

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85', title: 'Vista Panorâmica e Enquadramento Exterior' },
    { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85', title: 'Área de Receção e Acesso Reservado' },
    { url: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85', title: 'Detalhes de Iluminação e Conforto' },
    { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=85', title: 'Salões e Espaços Comuns' },
    { url: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1400&q=85', title: 'Pormenores Decorativos de Luxo' }
  ];

  const amenitiesList = [
    { icon: <Wifi className="w-6 h-6 text-[#c5a059]" />, title: 'Wi-Fi Rápido e Seguro', desc: 'Ligação de alta velocidade em todas as suítes com total privacidade.' },
    { icon: <Car className="w-6 h-6 text-[#c5a059]" />, title: 'Estacionamento Privado', desc: 'Garagem individual ou box fechada com acesso direto e discreto.' },
    { icon: <Wind className="w-6 h-6 text-[#c5a059]" />, title: 'Ar Condicionado', desc: 'Climatização silenciosa e regulável individualmente.' },
    { icon: <Coffee className="w-6 h-6 text-[#c5a059]" />, title: 'Pequeno-Almoço', desc: 'Serviço discreto servido diretamente na suíte a pedido.' },
    { icon: <ShieldCheck className="w-6 h-6 text-[#c5a059]" />, title: 'Privacidade Absoluta', desc: 'Check-in automatizado e confidencialidade garantida 24h.' },
    { icon: <Sparkles className="w-6 h-6 text-[#c5a059]" />, title: 'Limpeza Rigorosa', desc: 'Protocolos de desinfeção e higiene de excelência hospitalar.' },
    { icon: <Tv className="w-6 h-6 text-[#c5a059]" />, title: 'TV & Entretenimento', desc: 'Smart TVs com acesso a canais internacionais e streaming.' },
    { icon: <GlassWater className="w-6 h-6 text-[#c5a059]" />, title: 'Frigobar Abastecido', desc: 'Seleção de bebidas e snacks de qualidade superior.' }
  ];

  const faqs = [
    {
      q: 'O que é este site?',
      a: 'Este website é uma demonstração genérica criada pela TULU para ilustrar uma presença digital de excelência na área hoteleira. Todos os preços, dados e imagens apresentados são meramente ilustrativos e de exemplo.'
    },
    {
      q: 'Como funciona a reserva e o contacto?',
      a: 'Pode preencher o formulário de pedido de demonstração ou clicar diretamente no botão de WhatsApp para simular o contacto com a nossa equipa comercial. O sistema calcula automaticamente o valor estimado para fins de demonstração.'
    },
    {
      q: 'Existe garantia de total discrição?',
      a: 'Sim, este modelo de hospedaria foi desenhado a pensar na máxima privacidade, contando com garagens privativas e circuitos de circulação discretos.'
    },
    {
      q: 'Qual é a localização exata?',
      a: 'Para efeitos desta demonstração, a localização indicada é genericamente em Portugal, sendo personalizável para qualquer espaço ou região real.'
    }
  ];

  const selectedRoom = rooms.find(r => r.id === selectedRoomId) || rooms[1];
  
  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 1;
    const inTime = new Date(checkInDate).getTime();
    const outTime = new Date(checkOutDate).getTime();
    const diffTime = outTime - inTime;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const estimatedTotal = nights * selectedRoom.price;

  const handleSelectRoomAndScroll = (roomId: string) => {
    setSelectedRoomId(roomId);
    const element = document.getElementById('reservar-demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar uma reserva de demonstração:\n\n` +
      `• *Nome:* ${guestName || 'Visitante'}\n` +
      `• *Suíte:* ${selectedRoom.name} (${selectedRoom.price}€/noite - Preço de Exemplo)\n` +
      `• *Data de Entrada:* ${checkInDate || 'A definir'}\n` +
      `• *Data de Saída:* ${checkOutDate || 'A definir'}\n` +
      `• *Nº de Noites:* ${nights}\n` +
      `• *Hóspedes:* ${guestCount}\n` +
      `• *Total Estimado:* ${estimatedTotal}€ (Exemplo)\n` +
      `• *Observações:* ${observations || 'Nenhuma'}\n\n` +
      `Pedido através do site de demonstração Casa Atlântica.`
    );
    window.open(`https://wa.me/244928384383?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0b2320] text-[#fdfbf7] selection:bg-[#c5a059] selection:text-[#0b2320]">
      {/* Top Banner Notice */}
      <div className="bg-[#133833] border-b border-[#c5a059]/30 text-[#f4eee1] text-xs md:text-sm py-2 px-4 text-center font-medium tracking-wide">
        <span className="inline-flex items-center gap-1.5 justify-center">
          <Info className="w-4 h-4 text-[#c5a059] shrink-0" />
          <span>Website de demonstração — preços e imagens de exemplo. Localização genérica: Portugal.</span>
        </span>
      </div>

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0b2320]/95 backdrop-blur-md border-b border-[#1f4a43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          {/* Brand Zone */}
          <a href="#" className="flex items-center gap-3 text-xl font-bold tracking-tight text-[#fdfbf7] whitespace-nowrap shrink-0 group">
            <div className="w-10 h-10 rounded-lg bg-[#133833] border border-[#c5a059]/50 flex items-center justify-center text-[#c5a059] font-serif text-xl shadow-md group-hover:border-[#c5a059] transition-colors">
              CA
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-wide text-base sm:text-lg">Casa Atlântica</span>
              <span className="text-[10px] tracking-widest text-[#c5a059] uppercase font-sans">Suites & Hospedaria</span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#f4eee1]/85">
            <a href="#sobre" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">A Experiência</a>
            <a href="#quartos" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Quartos & Suítes</a>
            <a href="#comodidades" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Comodidades</a>
            <a href="#galeria" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Galeria</a>
            <a href="#faq" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">FAQ</a>
          </nav>

          {/* Primary Action Zone */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20mais%20informações%20sobre%20o%20site%20de%20demonstração%20Casa%20Atlântica."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] rounded-lg hover:bg-[#d4af37] transition-all shadow-lg shadow-[#c5a059]/20 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp TULU</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#fdfbf7] hover:text-[#c5a059] transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0f3832] border-b border-[#1f4a43] px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
            <nav className="flex flex-col space-y-3 font-medium text-base">
              <a 
                href="#sobre" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059] transition-colors"
              >
                A Experiência
              </a>
              <a 
                href="#quartos" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059] transition-colors"
              >
                Quartos & Suítes
              </a>
              <a 
                href="#comodidades" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059] transition-colors"
              >
                Comodidades
              </a>
              <a 
                href="#galeria" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059] transition-colors"
              >
                Galeria
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059] transition-colors"
              >
                FAQ
              </a>
            </nav>
            <div className="pt-2">
              <a
                href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20mais%20informações%20sobre%20o%20site%20de%20demonstração%20Casa%20Atlântica."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] rounded-lg shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Reservar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 lg:py-24">
        {/* Background Image with Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=85"
            alt="Casa Atlântica - Suíte de Luxo"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2320]/90 via-[#0b2320]/40 to-[#0b2320]/25" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto">
          {/* Demonstration Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#133833]/90 border border-[#c5a059]/60 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-6 shadow-lg backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Website de Demonstração</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#fdfbf7] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto text-balance">
            A Excelência em Conforto e Privacidade em Portugal
          </h1>

          <p className="text-lg sm:text-xl text-[#f4eee1]/90 font-sans max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Casa Atlântica — Um refúgio de sofisticação, discrição e bem-estar. Descubra suítes de alto padrão desenhadas para momentos memoráveis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <a
              href="#quartos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] rounded-xl hover:bg-[#d4af37] transition-all shadow-xl shadow-[#c5a059]/25 transform hover:-translate-y-0.5"
            >
              <span>Ver quartos e preços</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20mais%20informações%20sobre%20o%20site%20de%20demonstração%20Casa%20Atlântica."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#fdfbf7] bg-[#133833]/90 hover:bg-[#133833] border border-[#c5a059]/40 rounded-xl transition-all shadow-lg backdrop-blur-sm"
            >
              <MessageSquare className="w-4 h-4 text-[#c5a059]" />
              <span>Reservar pelo WhatsApp</span>
            </a>
          </div>

          {/* Trust Indicators Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto bg-[#0b2320]/85 border border-[#1f4a43] rounded-2xl p-4 sm:p-6 backdrop-blur-md shadow-2xl">
            <div className="flex items-center justify-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#c5a059]">Flexibilidade</h4>
                <p className="text-sm font-medium text-[#fdfbf7]">Check-in flexível 24h</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 text-left sm:border-x border-[#1f4a43] sm:px-4">
              <div className="w-10 h-10 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] shrink-0">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#c5a059]">Discrição</h4>
                <p className="text-sm font-medium text-[#fdfbf7]">Estacionamento privativo</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] shrink-0">
                <Wifi className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#c5a059]">Conectividade</h4>
                <p className="text-sm font-medium text-[#fdfbf7]">Wi-Fi ultrarrápido</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 lg:py-32 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#c5a059]/30 shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85"
                  alt="Experiência de luxo Casa Atlântica"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2320]/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#0b2320] border border-[#c5a059]/40 p-6 rounded-2xl shadow-2xl max-w-xs hidden sm:block">
                <div className="flex items-center gap-3 mb-2">
                  <Lock className="w-5 h-5 text-[#c5a059]" />
                  <span className="font-serif font-bold text-[#fdfbf7]">Privacidade Garantida</span>
                </div>
                <p className="text-xs text-[#f4eee1]/85">
                  Circuitos de acesso independentes e atendimento personalizado sem interrupções.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest">
                <span>A Experiência Casa Atlântica</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#fdfbf7] leading-tight">
                Privacidade, sofisticação e conforto sem igual
              </h2>
              <p className="text-base sm:text-lg text-[#f4eee1]/85 font-sans leading-relaxed">
                A Casa Atlântica demonstra o padrão ideal de acolhimento e requinte hoteleiro em Portugal. Cada detalhe é pensado para proporcionar uma estadia relaxante, com rigorosos padrões de limpeza, atendimento discreto e instalações de última geração.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#1f4a43]">
                <div>
                  <h4 className="text-2xl lg:text-3xl font-serif font-bold text-[#c5a059] mb-1">100%</h4>
                  <p className="text-xs sm:text-sm text-[#f4eee1]/80 uppercase tracking-wider">Confidencial</p>
                </div>
                <div>
                  <h4 className="text-2xl lg:text-3xl font-serif font-bold text-[#c5a059] mb-1">24/7</h4>
                  <p className="text-xs sm:text-sm text-[#f4eee1]/80 uppercase tracking-wider">Atendimento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms & Suites Section */}
      <section id="quartos" className="py-20 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Alojamentos Exclusivos</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
            Quartos e Suítes
          </h2>
          <p className="text-[#f4eee1]/80 text-base sm:text-lg font-light">
            Conheça as nossas opções de alojamento. Todos os preços indicados são meramente exemplificativos para demonstração.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {['todos', 'clássico', 'suíte'].map((filterKey) => (
              <button
                key={filterKey}
                onClick={() => setRoomFilter(filterKey)}
                className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                  roomFilter === filterKey
                    ? 'bg-[#c5a059] text-[#0b2320] shadow-md'
                    : 'bg-[#133833] text-[#f4eee1] hover:bg-[#1f4a43] border border-[#1f4a43]'
                }`}
              >
                {filterKey === 'todos' ? 'Todos os Quartos' : filterKey === 'clássico' ? 'Clássico' : 'Suítes de Luxo'}
              </button>
            ))}
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {rooms
            .filter((room) => {
              if (roomFilter === 'clássico') return room.id === 'quarto-classico';
              if (roomFilter === 'suíte') return room.id !== 'quarto-classico';
              return true;
            })
            .map((room) => (
              <div
                key={room.id}
                className="bg-[#0f3832] border border-[#1f4a43] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-[#c5a059]/60 transition-all duration-300"
              >
                <div>
                  {/* Room Image Top */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f3832] via-transparent to-transparent opacity-85" />
                    
                    {/* Price Badge prominently visible */}
                    <div className="absolute top-4 right-4 bg-[#0b2320]/95 backdrop-blur-md border border-[#c5a059]/60 px-4 py-2 rounded-xl text-[#c5a059] font-serif font-bold text-base shadow-2xl">
                      desde {room.price}€ <span className="text-xs font-sans font-normal text-[#fdfbf7]/90">/noite</span>
                    </div>

                    <div className="absolute top-4 left-4 bg-[#133833]/90 backdrop-blur-md border border-[#1f4a43] px-3 py-1 rounded-md text-[11px] font-medium text-[#f4eee1]">
                      Preço de exemplo
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-xs text-[#c5a059] font-semibold uppercase tracking-wider mb-2">
                      <span>{room.capacity}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.size}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#fdfbf7] mb-2">
                      {room.name}
                    </h3>
                    <p className="text-sm font-medium text-[#c5a059]/90 mb-4">
                      {room.tagline}
                    </p>
                    <p className="text-sm text-[#f4eee1]/80 leading-relaxed mb-6 font-light">
                      {room.description}
                    </p>

                    {/* Amenities Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {room.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-[#133833] border border-[#1f4a43] rounded-lg text-xs text-[#f4eee1]/95 font-medium shadow-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action */}
                <div className="px-6 sm:px-8 pb-8 pt-0">
                  <button
                    onClick={() => handleSelectRoomAndScroll(room.id)}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-semibold uppercase tracking-wider bg-[#133833] hover:bg-[#c5a059] text-[#fdfbf7] hover:text-[#0b2320] border border-[#c5a059]/40 rounded-xl transition-all shadow-lg group"
                  >
                    <span>Pedir reserva</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Amenities Section */}
      <section id="comodidades" className="py-20 lg:py-32 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
              <span>Serviços e Conforto</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
              Comodidades de Alta Qualidade
            </h2>
            <p className="text-[#f4eee1]/80 text-base sm:text-lg font-light">
              Tudo o que necessita para uma estadia tranquila, confortável e totalmente privada em Portugal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenitiesList.map((item, index) => (
              <div
                key={index}
                className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-6 hover:border-[#c5a059]/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center mb-5 shadow-inner">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#fdfbf7] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#f4eee1]/75 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
            <span>Galeria Visual</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
            Espaços e Detalhes
          </h2>
          <p className="text-[#f4eee1]/80 text-base sm:text-lg font-light">
            Clique em qualquer imagem para ampliar e explorar o ambiente da Casa Atlântica.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setActiveLightboxImage(img.url)}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#1f4a43] group cursor-pointer shadow-xl"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2320]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-medium text-[#fdfbf7]">{img.title}</span>
                  <Maximize2 className="w-4 h-4 text-[#c5a059]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveLightboxImage(null)}
        >
          <button 
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-6 right-6 p-3 bg-[#133833] text-[#fdfbf7] hover:text-[#c5a059] rounded-full border border-[#c5a059]/40 shadow-2xl transition-colors"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-[#c5a059]/30 shadow-2xl">
            <img 
              src={activeLightboxImage} 
              alt="Imagem ampliada" 
              className="w-full h-full object-contain max-h-[80vh]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* How to Book in 3 Steps */}
      <section className="py-20 lg:py-24 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
              <span>Processo Simples</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
              Como Reservar em 3 Passos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-8 relative shadow-xl">
              <div className="text-4xl font-serif font-bold text-[#c5a059]/30 absolute top-6 right-6">01</div>
              <div className="w-12 h-12 rounded-xl bg-[#133833] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-serif font-bold text-xl mb-6 shadow-inner">
                1
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fdfbf7] mb-3">Escolha a sua Suíte</h3>
              <p className="text-sm text-[#f4eee1]/75 font-light leading-relaxed">
                Navegue pelas opções de quartos e suítes e selecione a que melhor se adapta à sua preferência.
              </p>
            </div>

            <div className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-8 relative shadow-xl">
              <div className="text-4xl font-serif font-bold text-[#c5a059]/30 absolute top-6 right-6">02</div>
              <div className="w-12 h-12 rounded-xl bg-[#133833] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-serif font-bold text-xl mb-6 shadow-inner">
                2
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fdfbf7] mb-3">Preencha os Dados</h3>
              <p className="text-sm text-[#f4eee1]/75 font-light leading-relaxed">
                Indique as datas pretendidas e o número de hóspedes no formulário de demonstração abaixo.
              </p>
            </div>

            <div className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-8 relative shadow-xl">
              <div className="text-4xl font-serif font-bold text-[#c5a059]/30 absolute top-6 right-6">03</div>
              <div className="w-12 h-12 rounded-xl bg-[#133833] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-serif font-bold text-xl mb-6 shadow-inner">
                3
              </div>
              <h3 className="text-xl font-serif font-bold text-[#fdfbf7] mb-3">Confirme via WhatsApp</h3>
              <p className="text-sm text-[#f4eee1]/75 font-light leading-relaxed">
                Envie o pedido pré-preenchido diretamente para a equipa TULU via WhatsApp com um único clique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking / Demo Request Section */}
      <section id="reservar-demo" className="py-20 lg:py-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0f3832] border border-[#c5a059]/40 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
              <span>Simulador de Reserva</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-3">
              Pedido de Reserva / Demonstração
            </h2>
            <p className="text-sm sm:text-base text-[#f4eee1]/80 font-light">
              Selecione a sua suíte e datas. O sistema calculará o valor estimado com base nos preços de exemplo.
            </p>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Nome do Hóspede (Exemplo)
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ex: João Silva"
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] placeholder-[#f4eee1]/30 text-sm outline-none transition-colors"
                />
              </div>

              {/* Room Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Quarto / Suíte
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none transition-colors"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.price}€/noite (Exemplo)
                    </option>
                  ))}
                </select>
              </div>

              {/* Check-in Date */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Data de Entrada
                </label>
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none transition-colors"
                />
              </div>

              {/* Check-out Date */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Data de Saída
                </label>
                <input
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none transition-colors"
                />
              </div>

              {/* Guests Count */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Nº de Hóspedes
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none transition-colors"
                >
                  <option value="1">1 Hóspede</option>
                  <option value="2">2 Hóspedes</option>
                  <option value="3">3 Hóspedes</option>
                  <option value="4">4 Hóspedes</option>
                </select>
              </div>

              {/* Estimated Total Display */}
              <div className="bg-[#0b2320] border border-[#c5a059]/40 rounded-xl p-4 flex flex-col justify-center shadow-md">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c5a059]">Total Estimado (Exemplo)</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-serif font-bold text-[#fdfbf7]">{estimatedTotal}€</span>
                  <span className="text-xs text-[#f4eee1]/80">({nights} {nights === 1 ? 'noite' : 'noites'} x {selectedRoom.price}€)</span>
                </div>
              </div>
            </div>

            {/* Observations */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                Observações ou Pedidos Especiais
              </label>
              <textarea
                rows={3}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Ex: Pedido de pequeno-almoço na suíte..."
                className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] placeholder-[#f4eee1]/30 text-sm outline-none transition-colors resize-none"
              />
            </div>

            {/* Contact Info Notice */}
            <div className="bg-[#0b2320]/80 border border-[#1f4a43] p-4 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-[#c5a059] shrink-0 mt-0.5" />
              <div className="text-xs text-[#f4eee1]/85 space-y-1">
                <p><strong className="text-[#fdfbf7]">Contacto demo:</strong> WhatsApp TULU <span className="text-[#c5a059] font-mono">+244 928 384 383</span></p>
                <p>O botão abaixo abrirá o WhatsApp com a mensagem preenchida. <strong>Nenhum envio automático é efetuado sem o seu clique.</strong></p>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-4 px-6 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] hover:bg-[#d4af37] rounded-xl transition-all shadow-xl shadow-[#c5a059]/25 transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Enviar Pedido de Demonstração via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* FAQ & Location Section */}
      <section id="faq" className="py-20 lg:py-32 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-[#c5a059] text-xs font-semibold uppercase tracking-widest mb-3">
              <span>Esclarecimentos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="space-y-4 mb-20">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl overflow-hidden shadow-lg transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left font-serif font-bold text-lg text-[#fdfbf7] hover:text-[#c5a059] transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#c5a059]" /> : <ChevronDown className="w-5 h-5 text-[#f4eee1]/60" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#f4eee1]/80 font-light leading-relaxed border-t border-[#1f4a43]/50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Generic Location Notice */}
          <div className="bg-[#0b2320] border border-[#c5a059]/40 rounded-2xl p-8 text-center shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center mx-auto mb-4 text-[#c5a059]">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#fdfbf7] mb-2">Localização Genérica</h3>
            <p className="text-sm text-[#f4eee1]/80 max-w-xl mx-auto font-light mb-6">
              Portugal — localização de exemplo, a definir pelo cliente. Sem mapas de empresas reais ou moradas restritas.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c5a059] bg-[#133833] px-4 py-2 rounded-lg border border-[#1f4a43]">
              <Info className="w-4 h-4" />
              <span>Demonstração Institucional TULU</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081a17] border-t border-[#1f4a43] py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2 text-xl font-bold tracking-tight text-[#fdfbf7]">
            <div className="w-8 h-8 rounded-lg bg-[#133833] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-serif text-lg">
              CA
            </div>
            <span className="font-serif">Casa Atlântica — Suites & Hospedaria</span>
          </div>

          <p className="text-xs sm:text-sm text-[#f4eee1]/70 max-w-xl mx-auto font-light">
            Site de demonstração — preços e imagens de exemplo. Nenhuma empresa real associada.
          </p>

          <div className="pt-6 border-t border-[#1f4a43]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f4eee1]/60">
            <p>© 2026 Casa Atlântica. Todos os direitos reservados para efeitos de demonstração.</p>
            <p className="text-[#c5a059] font-medium">Demonstração criada pela TULU</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20mais%20informações%20sobre%20o%20site%20de%20demonstração%20Casa%20Atlântica."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#22bf5b] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
        aria-label="WhatsApp TULU"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-bold uppercase tracking-wider pl-0 group-hover:pl-2">
          WhatsApp TULU
        </span>
      </a>
    </div>
  );
}
