import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles,
  Building,
  Footprints,
  Bath,
  Trash2,
  HardHat,
  GlassWater,
  Cable,
  Package,
  Wrench,
  ChevronRight,
  Check
} from 'lucide-react';

const ServicesPage = () => {
  const mainServices = [
    {
      icon: Sparkles,
      title: 'Nettoyage de bureaux et locaux professionnels',
      description: 'Entretien quotidien ou périodique de vos espaces de travail pour un environnement sain et agréable.'
    },
    {
      icon: Building,
      title: 'Entretien des parties communes',
      description: 'Halls d\'entrée, escaliers, ascenseurs, couloirs : nous assurons la propreté de tous vos espaces partagés.'
    },
    {
      icon: Footprints,
      title: 'Nettoyage des sols',
      description: 'Aspiration, lavage, cirage, décapage : nous traitons tous types de sols (parquet, béton, carrelage, moquette).'
    },
    {
      icon: Bath,
      title: 'Nettoyage des sanitaires',
      description: 'Désinfection et entretien rigoureux de vos sanitaires et espaces de restauration.'
    },
    {
      icon: Trash2,
      title: 'Gestion des déchets',
      description: 'Collecte, tri et évacuation des déchets selon les normes environnementales en vigueur.'
    }
  ];

  const additionalServices = [
    {
      icon: HardHat,
      title: 'Remise en état fin de chantier',
      description: 'Nettoyage complet après travaux : dépoussiérage, nettoyage des vitres, décapage des sols, évacuation des gravats.'
    },
    {
      icon: GlassWater,
      title: 'Nettoyage de vitrerie',
      description: 'Nettoyage intérieur et extérieur de vos vitres, vitrines et façades vitrées avec du matériel professionnel.'
    },
    {
      icon: Cable,
      title: 'Vitrerie sur corde',
      description: 'Intervention en hauteur par des cordistes certifiés pour le nettoyage de vos façades et surfaces vitrées difficiles d\'accès.'
    },
    {
      icon: Package,
      title: 'Fourniture de consommables',
      description: 'Approvisionnement en papier, savon, désinfectant et autres consommables sanitaires pour vos locaux.'
    },
    {
      icon: Wrench,
      title: 'Petite maintenance',
      description: 'Petits travaux de maintenance : remplacement d\'ampoules, réparations mineures, ajustements divers.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Analyse des besoins',
      description: 'Nous étudions vos locaux, vos contraintes et vos attentes pour établir un cahier des charges précis.'
    },
    {
      step: '02',
      title: 'Devis personnalisé',
      description: 'Nous vous proposons une offre sur mesure, transparente et sans engagement, sous 24 heures.'
    },
    {
      step: '03',
      title: 'Mise en place',
      description: 'Nos équipes sont formées et briefées sur vos spécificités avant le démarrage des prestations.'
    },
    {
      step: '04',
      title: 'Suivi qualité',
      description: 'Un interlocuteur dédié assure le suivi et réalise des contrôles réguliers pour garantir votre satisfaction.'
    }
  ];

  return (
    <div className="min-h-screen pt-20" data-testid="services-page">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Nos services
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Des solutions de nettoyage{' '}
              <span className="gradient-text">complètes</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Du nettoyage courant à la remise en état après travaux, nous proposons une gamme 
              complète de services adaptés à tous vos besoins en propreté professionnelle.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 md:py-28" data-testid="main-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Services principaux
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Nettoyage courant & entretien régulier
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 border border-slate-100 card-hover"
              >
                <div className="service-icon mb-6">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 md:py-28 bg-slate-50" data-testid="additional-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Prestations complémentaires
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Nos services associés
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 border border-slate-100 card-hover"
              >
                <div className="service-icon mb-6">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28" data-testid="process-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Notre méthode
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Comment nous travaillons
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Un processus simple et efficace pour garantir votre satisfaction à chaque étape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={item.step} className="relative">
                {/* Connector line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-slate-200 -translate-x-4" />
                )}
                
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-700 text-white flex items-center justify-center mx-auto mb-6">
                    <span className="text-xl font-bold">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-slate-900" data-testid="why-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-medium uppercase tracking-widest text-violet-400 mb-4 block">
                Pourquoi nous choisir
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                La qualité professionnelle au service de votre entreprise
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                Avec plus de 15 ans d'expérience, EVS Services s'est imposé comme un partenaire 
                de confiance pour des centaines d'entreprises en France.
              </p>

              <ul className="space-y-4">
                {[
                  'Équipes formées et qualifiées',
                  'Matériel et produits professionnels',
                  'Réactivité sous 24 heures',
                  'Interlocuteur unique dédié',
                  'Contrôle qualité régulier',
                  'Assurance responsabilité civile'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center">
                      <Check size={14} className="text-teal-400" />
                    </div>
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                  alt="Équipe de nettoyage professionnelle"
                  className="w-full h-auto"
                />
              </div>
              {/* Stats overlay */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-xl">
                <div className="text-4xl font-bold text-violet-600 mb-1">100+</div>
                <div className="text-slate-600">Clients satisfaits</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Besoin d'un service sur mesure ?
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Contactez-nous pour discuter de vos besoins spécifiques. 
            Nous construisons avec vous la solution adaptée à votre entreprise.
          </p>
          <Link
            to="/contact"
            className="btn-primary inline-flex items-center gap-2"
            data-testid="services-cta"
          >
            Demander un devis gratuit
            <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
