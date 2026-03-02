import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Phone, 
  Star, 
  Building2, 
  Gem, 
  Briefcase, 
  Factory, 
  PartyPopper, 
  Wheat,
  Shield,
  Award,
  Handshake,
  ArrowRight
} from 'lucide-react';

const HomePage = () => {
  const stats = [
    { value: '100+', label: 'Clients satisfaits' },
    { value: '15+', label: "Ans d'expérience" },
    { value: '24h', label: 'Réactivité garantie' },
    { value: '6', label: 'Secteurs couverts' },
  ];

  const sectors = [
    { icon: Building2, name: 'Commerce', desc: 'Centres commerciaux, grande distribution, retail' },
    { icon: Gem, name: 'Luxe', desc: 'Espaces haut de gamme et enseignes de prestige' },
    { icon: Briefcase, name: 'Tertiaire', desc: 'Bureaux, parkings, espaces culturels et sportifs' },
    { icon: Factory, name: 'Industriel', desc: 'Alimentaire, pharmaceutique, automobile' },
    { icon: PartyPopper, name: 'Événementiel', desc: 'Salons, expositions, lieux de réception' },
    { icon: Wheat, name: 'Agroalimentaire', desc: 'Normes HACCP, cuisines professionnelles' },
  ];

  const values = [
    { icon: Shield, title: 'Fiabilité', desc: 'Respect des délais, des engagements et de la qualité promise à chaque intervention.' },
    { icon: Award, title: 'Exigence', desc: 'Standards élevés, équipes formées, matériel professionnel. Aucun compromis sur la qualité.' },
    { icon: Handshake, title: 'Engagement', desc: 'Un interlocuteur dédié, une relation de confiance durable et une disponibilité sans faille.' },
  ];

  const testimonials = [
    {
      text: "Service sérieux et constant ! L'équipe est réactive, soigneuse et le résultat est toujours au rendez-vous.",
      company: 'Hairline',
      sector: "Salon d'esthétique",
      logo: 'https://i.ibb.co/35Dft14R/Sigle-nb-1.png'
    },
    {
      text: "Nous sommes très satisfaits des équipes EVS. L'agent est toujours disponible et sympathique.",
      company: 'Nextdesk',
      sector: 'Cabinet de conseil',
      logo: 'https://i.ibb.co/VcyvJfxD/Logo-ND.png'
    },
    {
      text: "Intervention efficace et professionnelle. Les locaux sont toujours impeccables et le service est fiable.",
      company: 'Fridella Automobile',
      sector: 'Secteur automobile',
      logo: 'https://i.ibb.co/d4JpQJy6/logo.png'
    },
  ];

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center" data-testid="hero-section">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80"
            alt="Bureau moderne et propre"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-40">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Interventions partout en France
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up">
              Votre partenaire{' '}
              <span className="gradient-text">propreté</span>
            </h1>

            {/* Keywords */}
            <div className="flex flex-wrap gap-3 mb-8 animate-fade-in-up stagger-1">
              {['Fiabilité', 'Exigence', 'Engagement'].map((word) => (
                <span
                  key={word}
                  className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium"
                >
                  {word}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed animate-fade-in-up stagger-2">
              Spécialiste du nettoyage professionnel pour les commerces, entreprises tertiaires, 
              secteur luxe, événementiel, industriel et agroalimentaire. 
              <strong className="text-white"> Réactifs, qualifiés et discrets.</strong>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3">
              <Link
                to="/contact"
                className="btn-violet flex items-center justify-center gap-2"
                data-testid="hero-cta-devis"
              >
                Devis gratuit
                <ChevronRight size={18} strokeWidth={2} />
              </Link>
              <a
                href="tel:+33184160305"
                className="btn-secondary flex items-center justify-center gap-2"
                data-testid="hero-cta-phone"
              >
                <Phone size={18} strokeWidth={1.5} />
                01 84 16 03 05
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-fade-in-up stagger-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-dark rounded-2xl p-6 text-center"
              >
                <div className="stat-number mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-24 md:py-32 bg-slate-50" data-testid="sectors-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Secteurs d'activité
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Nous intervenons dans{' '}
              <span className="gradient-text">tous vos secteurs</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              De la grande distribution aux enseignes de prestige, nos équipes s'adaptent 
              aux exigences spécifiques de chaque secteur d'activité.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector, index) => (
              <div
                key={sector.name}
                className="bg-white rounded-2xl p-8 border border-slate-100 card-hover group"
              >
                <div className="service-icon mb-6">
                  <sector.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{sector.name}</h3>
                <p className="text-slate-600">{sector.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              to="/secteurs"
              className="inline-flex items-center gap-2 text-violet-600 font-semibold hover:gap-4 transition-all"
              data-testid="sectors-cta"
            >
              Découvrir tous nos secteurs
              <ArrowRight size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Nos engagements
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Ce qui nous <span className="gradient-text">définit</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center p-8"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-100 to-teal-50 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={36} strokeWidth={1.5} className="text-violet-600" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-slate-50" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Témoignages
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Ce que disent <span className="gradient-text">nos clients</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="#FBBF24" color="#FBBF24" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-slate-700 mb-8 leading-relaxed">"{testimonial.text}"</p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img
                      src={testimonial.logo}
                      alt={testimonial.company}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.company}</div>
                    <div className="text-sm text-slate-500">{testimonial.sector}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-slate-900 relative overflow-hidden" data-testid="cta-section">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Prêt à transformer vos espaces ?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé. 
            Réponse garantie sous 24 heures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-violet flex items-center justify-center gap-2"
              data-testid="cta-devis"
            >
              Demander un devis gratuit
              <ChevronRight size={18} strokeWidth={2} />
            </Link>
            <a
              href="tel:+33184160305"
              className="btn-secondary flex items-center justify-center gap-2"
              data-testid="cta-phone"
            >
              <Phone size={18} strokeWidth={1.5} />
              01 84 16 03 05
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
