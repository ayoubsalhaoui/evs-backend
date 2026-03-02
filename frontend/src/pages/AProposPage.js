import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Award, 
  Handshake, 
  Users, 
  Clock, 
  MapPin,
  ChevronRight,
  Target,
  Heart,
  Zap
} from 'lucide-react';

const AProposPage = () => {
  const values = [
    {
      icon: Shield,
      title: 'Fiabilité',
      description: 'Respect des délais, des engagements et de la qualité promise à chaque intervention, sans exception. Vous pouvez compter sur nous.'
    },
    {
      icon: Award,
      title: 'Exigence',
      description: 'Standards élevés, équipes formées, matériel professionnel. Nous ne faisons aucun compromis sur la qualité de nos prestations.'
    },
    {
      icon: Handshake,
      title: 'Engagement',
      description: 'Un interlocuteur dédié, une relation de confiance durable et une disponibilité sans faille pour répondre à vos besoins.'
    }
  ];

  const stats = [
    { value: '15+', label: "Années d'expérience", icon: Clock },
    { value: '100+', label: 'Clients satisfaits', icon: Users },
    { value: 'France', label: 'Zone d\'intervention', icon: MapPin },
    { value: '24h', label: 'Réactivité garantie', icon: Zap },
  ];

  const pillars = [
    {
      icon: Target,
      title: 'Notre Mission',
      description: 'Offrir à chaque entreprise un environnement de travail propre, sain et agréable, quel que soit son secteur d\'activité. Nous croyons qu\'un espace bien entretenu contribue au bien-être des collaborateurs et à l\'image de l\'entreprise.'
    },
    {
      icon: Heart,
      title: 'Nos Valeurs',
      description: 'Le respect, la transparence et l\'excellence guident chacune de nos actions. Nous traitons vos locaux comme s\'ils étaient les nôtres, avec le même soin et la même attention aux détails.'
    },
    {
      icon: Users,
      title: 'Notre Équipe',
      description: 'Des professionnels formés, motivés et impliqués. Chaque membre de notre équipe partage notre vision de l\'excellence et s\'engage à fournir un service de qualité irréprochable.'
    }
  ];

  return (
    <div className="min-h-screen pt-20" data-testid="apropos-page">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
                À propos de nous
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Plus de 15 ans d'expertise au service de la{' '}
                <span className="gradient-text">propreté professionnelle</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                EVS Services est née de la conviction qu'un espace propre est le fondement 
                d'un environnement de travail productif et agréable. Depuis plus de 15 ans, 
                nous accompagnons les entreprises françaises dans leur quête d'excellence.
              </p>
              <Link
                to="/contact"
                className="btn-primary inline-flex items-center gap-2"
                data-testid="apropos-cta"
              >
                Nous contacter
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                  alt="Équipe EVS Services"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center">
                    <Award size={24} className="text-violet-600" />
                  </div>
                  <div className="font-semibold text-slate-900">Qualité certifiée</div>
                </div>
                <p className="text-sm text-slate-600">
                  Nos équipes sont formées aux normes les plus exigeantes du secteur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-900" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={28} strokeWidth={1.5} className="text-violet-400" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Values, Team */}
      <section className="py-20 md:py-28" data-testid="pillars-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Ce qui nous anime
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Les fondements de notre entreprise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-8 border border-slate-100 card-hover"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-teal-50 flex items-center justify-center mb-6">
                  <pillar.icon size={32} strokeWidth={1.5} className="text-violet-600" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{pillar.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Nos engagements
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Ce qui nous <span className="gradient-text">définit</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Trois valeurs fondamentales qui guident chacune de nos interventions 
              et qui font de nous un partenaire de confiance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 border border-slate-100 text-center card-hover"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-700 flex items-center justify-center mx-auto mb-6">
                  <value.icon size={36} strokeWidth={1.5} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28" data-testid="story-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80"
                  alt="Nettoyage professionnel"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=400&q=80"
                  alt="Équipe au travail"
                  className="rounded-2xl w-full h-48 object-cover mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"
                  alt="Bureau propre"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80"
                  alt="Cuisine professionnelle"
                  className="rounded-2xl w-full h-48 object-cover mt-8"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
                Notre histoire
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Une aventure humaine au service de la propreté
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  EVS Services a été fondée il y a plus de 15 ans avec une vision claire : 
                  offrir aux entreprises un service de nettoyage professionnel alliant 
                  qualité, fiabilité et respect de l'environnement.
                </p>
                <p>
                  Au fil des années, nous avons développé une expertise reconnue dans 
                  de nombreux secteurs : commerce, luxe, tertiaire, industrie, événementiel 
                  et agroalimentaire. Cette diversité nous a permis de constituer des 
                  équipes polyvalentes et hautement qualifiées.
                </p>
                <p>
                  Aujourd'hui, EVS Services intervient sur l'ensemble du territoire français, 
                  avec une équipe de professionnels dévoués qui partagent nos valeurs 
                  d'excellence et notre engagement envers la satisfaction client.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à nous faire confiance ?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Rejoignez les centaines d'entreprises qui nous font déjà confiance 
            pour l'entretien de leurs locaux.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-violet inline-flex items-center justify-center gap-2"
            >
              Demander un devis
              <ChevronRight size={18} />
            </Link>
            <a
              href="tel:+33184160305"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              01 84 16 03 05
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AProposPage;
