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
  Lock
} from 'lucide-react';

interface Room {
  id: string;
  name: string;
  tagline: string;
  prices: {
    twoHours: number;
    fourHours: number;
    overnight: number;
  };
  capacity: string;
  size: string;
  image: string;
  amenities: string[];
  description: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState('suite-conforto');
  const [selectedPeriod, setSelectedPeriod] = useState<'twoHours' | 'fourHours' | 'overnight'>('overnight');
  const [guestName, setGuestName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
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
      prices: { twoHours: 25, fourHours: 35, overnight: 45 },
      capacity: '2 Hóspedes',
      size: '28 m²',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Wi-Fi Gratuito', 'Ar Condicionado', 'TV Ecrã Plano', 'Frigobar', 'Garagem Privativa'],
      description: 'Ambiente acolhedor e intimista, ideal para escapadas relaxantes.'
    },
    {
      id: 'quarto-atlantico',
      name: 'Quarto Atlântico',
      tagline: 'Ambiente moderno com inspiração costeira',
      prices: { twoHours: 30, fourHours: 42, overnight: 55 },
      capacity: '2 Hóspedes',
      size: '32 m²',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Cama Queen Size', 'Wi-Fi Rápido', 'Ar Condicionado', 'Smart TV', 'Garagem Privativa'],
      description: 'Decoração luminosa e elegante com apontamentos contemporâneos.'
    },
    {
      id: 'suite-conforto',
      name: 'Suíte Conforto',
      tagline: 'Espaço superior com comodidades refinadas',
      prices: { twoHours: 35, fourHours: 50, overnight: 65 },
      capacity: '2 Hóspedes',
      size: '38 m²',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Cama King Size', 'Wi-Fi de Alta Velocidade', 'Ar Condicionado', 'Smart TV 55"', 'Frigobar Premium'],
      description: 'Equipada com mobiliário contemporâneo e zona de estar privativa.'
    },
    {
      id: 'suite-varanda',
      name: 'Suíte Varanda',
      tagline: 'Espaço arejado com acesso exterior privativo',
      prices: { twoHours: 40, fourHours: 58, overnight: 75 },
      capacity: '2 Hóspedes',
      size: '42 m²',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Varanda Privativa', 'Cama King Size', 'Wi-Fi Rápido', 'Ar Condicionado', 'Frigobar VIP'],
      description: 'Luz natural abundante e zona exterior reservada para maior bem-estar.'
    },
    {
      id: 'suite-jardim',
      name: 'Suíte Jardim',
      tagline: 'Luz natural e pátio exterior privativo',
      prices: { twoHours: 45, fourHours: 65, overnight: 85 },
      capacity: '2-3 Hóspedes',
      size: '48 m²',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Pátio Exterior', 'Cama King Size', 'Wi-Fi Rápido', 'Ar Condicionado', 'Garagem Box'],
      description: 'Combina requinte interior com um agradável pátio ajardinado.'
    },
    {
      id: 'suite-spa',
      name: 'Suíte Spa',
      tagline: 'Relaxe com comodidades de bem-estar dedicadas',
      prices: { twoHours: 55, fourHours: 80, overnight: 105 },
      capacity: '2 Hóspedes',
      size: '55 m²',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Banheira de Hidromassagem', 'Cama King Size', 'Smart TV 65"', 'Frigobar Gourmet', 'Garagem Box'],
      description: 'Focada no relaxamento profundo com banheira de hidromassagem.'
    },
    {
      id: 'suite-premium',
      name: 'Suíte Premium',
      tagline: 'O expoente máximo de luxo e exclusividade',
      prices: { twoHours: 65, fourHours: 90, overnight: 120 },
      capacity: '2-4 Hóspedes',
      size: '65 m²',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Jacuzzi Privativo', 'Sala de Estar', 'Cama King Size', 'Smart TV 65"', 'Frigobar Gourmet'],
      description: 'Amplo espaço decorado com sofisticação e máxima privacidade.'
    },
    {
      id: 'suite-presidencial',
      name: 'Suíte Presidencial Atlântica',
      tagline: 'Luxo absoluto, máxima área e atendimento VIP',
      prices: { twoHours: 80, fourHours: 115, overnight: 150 },
      capacity: '2-4 Hóspedes',
      size: '85 m²',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=85',
      amenities: ['Jacuzzi Gigante', 'Sala de Refeições', 'Check-in VIP', 'Garagem Box Fechada', 'Frigobar VIP Completo'],
      description: 'A joia da Coroa. Espaço sumptuoso com todas as comodidades de excelência.'
    }
  ];

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85', title: 'Vista Panorâmica' },
    { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85', title: 'Receção Reservada' },
    { url: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85', title: 'Iluminação Ambiente' },
    { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=85', title: 'Salões Exclusivos' }
  ];

  const amenitiesList = [
    { icon: <Wifi className="w-5 h-5 text-[#c5a059]" />, title: 'Wi-Fi Rápido' },
    { icon: <Car className="w-5 h-5 text-[#c5a059]" />, title: 'Estacionamento Privado' },
    { icon: <Wind className="w-5 h-5 text-[#c5a059]" />, title: 'Ar Condicionado' },
    { icon: <Coffee className="w-5 h-5 text-[#c5a059]" />, title: 'Pequeno-Almoço' },
    { icon: <ShieldCheck className="w-5 h-5 text-[#c5a059]" />, title: 'Privacidade 24h' },
    { icon: <Tv className="w-5 h-5 text-[#c5a059]" />, title: 'Smart TV' },
    { icon: <GlassWater className="w-5 h-5 text-[#c5a059]" />, title: 'Frigobar Abastecido' },
    { icon: <Sparkles className="w-5 h-5 text-[#c5a059]" />, title: 'Limpeza Rigorosa' }
  ];

  const faqs = [
    {
      q: 'Como funciona a reserva?',
      a: 'Selecione a sua suíte e o período pretendido (2 horas, 4 horas ou Pernoite), preencha os dados e confirme via WhatsApp.'
    },
    {
      q: 'Existe total privacidade e discrição?',
      a: 'Sim, o acesso é totalmente reservado, com garagens individuais e circuitos independentes.'
    },
    {
      q: 'Qual é o horário de funcionamento?',
      a: 'Aberto 24 horas por dia, todos os dias da semana.'
    }
  ];

  const selectedRoom = rooms.find(r => r.id === selectedRoomId) || rooms[2];
  
  const getPeriodPrice = (room: Room) => {
    if (selectedPeriod === 'twoHours') return room.prices.twoHours;
    if (selectedPeriod === 'fourHours') return room.prices.fourHours;
    return room.prices.overnight;
  };

  const currentPrice = getPeriodPrice(selectedRoom);

  const handleSelectRoomAndScroll = (roomId: string, periodType?: 'twoHours' | 'fourHours' | 'overnight') => {
    setSelectedRoomId(roomId);
    if (periodType) {
      setSelectedPeriod(periodType);
    }
    const element = document.getElementById('reservar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const periodLabel = selectedPeriod === 'twoHours' ? '2 Horas' : selectedPeriod === 'fourHours' ? '4 Horas' : 'Pernoite';
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar uma reserva:\n\n` +
      `• *Nome:* ${guestName || 'Visitante'}\n` +
      `• *Suíte:* ${selectedRoom.name}\n` +
      `• *Período:* ${periodLabel}\n` +
      `• *Data:* ${checkInDate || 'Hoje'}\n` +
      `• *Hóspedes:* ${guestCount}\n` +
      `• *Total:* ${currentPrice}€\n` +
      `• *Observações:* ${observations || 'Nenhuma'}`
    );
    window.open(`https://wa.me/244928384383?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0b2320] text-[#fdfbf7] selection:bg-[#c5a059] selection:text-[#0b2320]">
      {/* Navigation Bar - Clean Hotel Real style */}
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
            <a href="#quartos" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Suítes</a>
            <a href="#comodidades" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Comodidades</a>
            <a href="#galeria" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">Galeria</a>
            <a href="#faq" className="hover:text-[#c5a059] transition-colors whitespace-nowrap shrink-0">FAQ</a>
          </nav>

          {/* Primary Action Zone */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20informações%20sobre%20as%20suítes."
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
              <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059]">A Experiência</a>
              <a href="#quartos" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059]">Suítes</a>
              <a href="#comodidades" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059]">Comodidades</a>
              <a href="#galeria" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059]">Galeria</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-[#1f4a43]/50 hover:text-[#c5a059]">FAQ</a>
            </nav>
            <div className="pt-2">
              <a
                href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20informações%20sobre%20as%20suítes."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] rounded-lg shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp TULU</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section - Clean, no demo badge */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-24">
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
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#fdfbf7] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto text-balance">
            Privacidade e Requinte em Portugal
          </h1>

          <p className="text-lg sm:text-xl text-[#f4eee1]/95 font-sans max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Suítes exclusivas com garagem privativa, total discrição e conforto absoluto 24h por dia.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <a
              href="#quartos"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] rounded-xl hover:bg-[#d4af37] transition-all shadow-xl shadow-[#c5a059]/25 transform hover:-translate-y-0.5"
            >
              <span>Ver Suítes e Preços</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20informações%20sobre%20as%20suítes."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#fdfbf7] bg-[#133833]/90 hover:bg-[#133833] border border-[#c5a059]/40 rounded-xl transition-all shadow-lg backdrop-blur-sm"
            >
              <MessageSquare className="w-4 h-4 text-[#c5a059]" />
              <span>Reservar via WhatsApp</span>
            </a>
          </div>

          {/* Quick Trust Bar */}
          <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto bg-[#0b2320]/85 border border-[#1f4a43] rounded-2xl p-4 backdrop-blur-md shadow-2xl text-center">
            <div>
              <p className="text-xs text-[#c5a059] uppercase font-semibold">Acesso</p>
              <p className="text-sm font-medium text-[#fdfbf7]">24 Horas</p>
            </div>
            <div className="border-x border-[#1f4a43]">
              <p className="text-xs text-[#c5a059] uppercase font-semibold">Garagem</p>
              <p className="text-sm font-medium text-[#fdfbf7]">Privativa</p>
            </div>
            <div>
              <p className="text-xs text-[#c5a059] uppercase font-semibold">Discrição</p>
              <p className="text-sm font-medium text-[#fdfbf7]">Absoluta</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Short & Visual */}
      <section id="sobre" className="py-16 lg:py-24 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-3 block">A Experiência</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#fdfbf7] mb-6">
            O refúgio perfeito para momentos de tranquilidade
          </h2>
          <p className="text-base sm:text-lg text-[#f4eee1]/85 font-light leading-relaxed">
            Na Casa Atlântica, cada suíte foi concebida para proporcionar o máximo bem-estar. Garagens individuais, check-in discreto e serviço de excelência.
          </p>
        </div>
      </section>

      {/* Rooms & Suites Section (8 Rooms with 3-column period pricing table) */}
      <section id="quartos" className="py-20 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-3 block">Alojamentos</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdfbf7] tracking-tight mb-4">
            Nossas Suítes & Quartos
          </h2>
          <p className="text-[#f4eee1]/80 text-base font-light">
            Escolha o espaço ideal e verifique as tarifas por período.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {['todos', 'quartos', 'suítes'].map((filterKey) => (
              <button
                key={filterKey}
                onClick={() => setRoomFilter(filterKey)}
                className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                  roomFilter === filterKey
                    ? 'bg-[#c5a059] text-[#0b2320] shadow-md'
                    : 'bg-[#133833] text-[#f4eee1] hover:bg-[#1f4a43] border border-[#1f4a43]'
                }`}
              >
                {filterKey === 'todos' ? 'Todos' : filterKey === 'quartos' ? 'Quartos' : 'Suítes'}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {rooms
            .filter((room) => {
              if (roomFilter === 'quartos') return room.id.includes('quarto');
              if (roomFilter === 'suítes') return room.id.includes('suite');
              return true;
            })
            .map((room) => (
              <div
                key={room.id}
                className="bg-[#0f3832] border border-[#1f4a43] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-[#c5a059]/60 transition-all duration-300"
              >
                <div>
                  {/* Photo at top */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f3832] via-transparent to-transparent opacity-85" />
                    
                    <div className="absolute top-4 left-4 bg-[#0b2320]/95 backdrop-blur-md border border-[#c5a059]/40 px-3.5 py-1.5 rounded-lg text-[#c5a059] font-serif font-bold text-xs uppercase">
                      {room.capacity} · {room.size}
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#fdfbf7] mb-1">
                      {room.name}
                    </h3>
                    <p className="text-sm text-[#c5a059] font-medium mb-4">
                      {room.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-[#f4eee1]/80 leading-relaxed mb-6 font-light">
                      {room.description}
                    </p>

                    {/* 3-Column Period Pricing Table */}
                    <div className="grid grid-cols-3 gap-2 bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-4 mb-6 text-center shadow-inner">
                      <div 
                        onClick={() => handleSelectRoomAndScroll(room.id, 'twoHours')}
                        className="cursor-pointer p-2 rounded-xl hover:bg-[#133833] transition-colors"
                      >
                        <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#c5a059] font-semibold">2 Horas</span>
                        <span className="block text-lg sm:text-xl font-serif font-bold text-[#fdfbf7] mt-0.5">{room.prices.twoHours}€</span>
                      </div>
                      <div 
                        onClick={() => handleSelectRoomAndScroll(room.id, 'fourHours')}
                        className="cursor-pointer p-2 rounded-xl hover:bg-[#133833] transition-colors border-x border-[#1f4a43]"
                      >
                        <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#c5a059] font-semibold">4 Horas</span>
                        <span className="block text-lg sm:text-xl font-serif font-bold text-[#fdfbf7] mt-0.5">{room.prices.fourHours}€</span>
                      </div>
                      <div 
                        onClick={() => handleSelectRoomAndScroll(room.id, 'overnight')}
                        className="cursor-pointer p-2 rounded-xl hover:bg-[#133833] transition-colors"
                      >
                        <span className="block text-[10px] sm:text-xs uppercase tracking-wider text-[#c5a059] font-semibold">Pernoite</span>
                        <span className="block text-lg sm:text-xl font-serif font-bold text-[#c5a059] mt-0.5">{room.prices.overnight}€</span>
                      </div>
                    </div>

                    {/* Amenities list (4-5 items) */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {room.amenities.slice(0, 5).map((amenity, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#133833] border border-[#1f4a43] rounded-lg text-xs text-[#f4eee1]/90 font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Button */}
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

      {/* Amenities Section - Compact */}
      <section id="comodidades" className="py-16 lg:py-24 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-2 block">Comodidades</span>
            <h2 className="text-3xl font-serif font-bold text-[#fdfbf7]">Tudo para o seu conforto</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {amenitiesList.map((item, index) => (
              <div
                key={index}
                className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl p-4 text-center hover:border-[#c5a059]/50 transition-colors shadow-md flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-xl bg-[#133833] border border-[#c5a059]/30 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <h4 className="text-xs font-medium text-[#fdfbf7]">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-2 block">Galeria</span>
          <h2 className="text-3xl font-serif font-bold text-[#fdfbf7]">Ambiente e Detalhes</h2>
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
                <span className="text-xs font-medium text-[#fdfbf7]">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveLightboxImage(null)}
        >
          <button 
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-6 right-6 p-3 bg-[#133833] text-[#fdfbf7] hover:text-[#c5a059] rounded-full border border-[#c5a059]/40"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-[#c5a059]/30">
            <img src={activeLightboxImage} alt="Ampliada" className="w-full h-full object-contain max-h-[80vh]" referrerPolicy="no-referrer" />
          </div>
        </div>
      )}

      {/* Booking Form Section */}
      <section id="reservar" className="py-20 lg:py-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0f3832] border border-[#c5a059]/40 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-2 block">Reservas</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#fdfbf7] mb-3">
              Pedido de Reserva
            </h2>
            <p className="text-sm text-[#f4eee1]/80 font-light">
              Selecione a suíte, o período e confirme via WhatsApp.
            </p>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] placeholder-[#f4eee1]/30 text-sm outline-none"
                />
              </div>

              {/* Room Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Suíte / Quarto
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — ({r.prices.overnight}€ Pernoite)
                    </option>
                  ))}
                </select>
              </div>

              {/* Period Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Período
                </label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value as any)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none"
                >
                  <option value="twoHours">2 Horas ({selectedRoom.prices.twoHours}€)</option>
                  <option value="fourHours">4 Horas ({selectedRoom.prices.fourHours}€)</option>
                  <option value="overnight">Pernoite ({selectedRoom.prices.overnight}€)</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none"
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
                  className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] text-sm outline-none"
                >
                  <option value="1">1 Hóspede</option>
                  <option value="2">2 Hóspedes</option>
                  <option value="3">3 Hóspedes</option>
                  <option value="4">4 Hóspedes</option>
                </select>
              </div>

              {/* Total Display */}
              <div className="bg-[#0b2320] border border-[#c5a059]/40 rounded-xl p-4 flex flex-col justify-center">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c5a059]">Total a Pagar</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-serif font-bold text-[#fdfbf7]">{currentPrice}€</span>
                  <span className="text-xs text-[#f4eee1]/80">({selectedPeriod === 'twoHours' ? '2 Horas' : selectedPeriod === 'fourHours' ? '4 Horas' : 'Pernoite'})</span>
                </div>
              </div>
            </div>

            {/* Observations */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#c5a059] mb-2">
                Observações (Opcional)
              </label>
              <input
                type="text"
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Ex: Pedido especial..."
                className="w-full bg-[#0b2320] border border-[#1f4a43] focus:border-[#c5a059] rounded-xl px-4 py-3.5 text-[#fdfbf7] placeholder-[#f4eee1]/30 text-sm outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-4 px-6 text-sm font-semibold uppercase tracking-wider text-[#0b2320] bg-[#c5a059] hover:bg-[#d4af37] rounded-xl transition-all shadow-xl shadow-[#c5a059]/25"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Enviar Pedido via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* FAQ & Footer */}
      <section id="faq" className="py-16 bg-[#0d2b27] border-y border-[#1f4a43]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#c5a059] mb-2 block">FAQ</span>
            <h2 className="text-3xl font-serif font-bold text-[#fdfbf7]">Perguntas Frequentes</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="bg-[#0b2320] border border-[#1f4a43] rounded-2xl overflow-hidden shadow-md">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left font-serif font-bold text-base text-[#fdfbf7] hover:text-[#c5a059]"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#c5a059]" /> : <ChevronDown className="w-5 h-5 text-[#f4eee1]/60" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#f4eee1]/80 font-light border-t border-[#1f4a43]/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer with discreet demo notice */}
      <footer className="bg-[#081a17] border-t border-[#1f4a43] py-10 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2 text-lg font-bold tracking-tight text-[#fdfbf7]">
            <div className="w-7 h-7 rounded-lg bg-[#133833] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] font-serif text-sm">
              CA
            </div>
            <span className="font-serif">Casa Atlântica — Suites & Hospedaria</span>
          </div>

          <p className="text-xs text-[#f4eee1]/50 font-light">
            Website de demonstração institucional — imagens e preços de exemplo. Localização genérica: Portugal.
          </p>

          <div className="pt-4 border-t border-[#1f4a43]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f4eee1]/60">
            <p>© 2026 Casa Atlântica. Todos os direitos reservados.</p>
            <p className="text-[#c5a059] font-medium">Criado pela TULU</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/244928384383?text=Olá!%20Gostaria%20de%20obter%20informações%20sobre%20as%20suítes."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#22bf5b] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center group"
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
