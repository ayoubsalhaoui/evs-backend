import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Gem, 
  Briefcase, 
  Factory, 
  PartyPopper, 
  Wheat,
  ChevronRight,
  Check
} from 'lucide-react';

const SecteursPage = () => {
  const sectors = [
    {
      id: 'commerce',
      icon: Building2,
      name: 'Commerce & Retail',
      subtitle: 'Centres commerciaux, grande distribution, retail spécialisé',
      description: `Le secteur du commerce exige une propreté irréprochable pour accueillir vos clients dans les meilleures conditions. Nos équipes interviennent dans les centres commerciaux, les grandes surfaces et les boutiques spécialisées avec une attention particulière aux zones à fort passage.`,
      features: [
        'Nettoyage des surfaces de vente et allées',
        'Entretien des vitrines et façades',
        'Gestion des zones de stockage',
        'Nettoyage des sanitaires clients',
        'Intervention hors heures d\'ouverture',
        'Protocoles anti-COVID adaptés'
      ],
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'luxe',
      icon: Gem,
      name: 'Luxe & Prestige',
      subtitle: 'Espaces haut de gamme et enseignes de prestige',
      description: `Les enseignes de luxe méritent un service d'exception. Nos agents sont spécialement formés pour intervenir dans les boutiques de prestige, les showrooms et les espaces VIP avec la plus grande discrétion et un souci du détail absolu.`,
      features: [
        'Agents formés aux codes du luxe',
        'Produits et techniques adaptés aux matériaux nobles',
        'Discrétion et confidentialité garanties',
        'Horaires flexibles et intervention de nuit',
        'Entretien des espaces d\'exposition',
        'Traitement des surfaces délicates'
      ],
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'tertiaire',
      icon: Briefcase,
      name: 'Tertiaire & Bureaux',
      subtitle: 'Bureaux, parkings, espaces culturels et sportifs',
      description: `Un environnement de travail propre améliore la productivité et le bien-être de vos collaborateurs. Nous prenons en charge l'entretien complet de vos locaux professionnels, des bureaux aux espaces communs, en passant par les parkings et zones techniques.`,
      features: [
        'Nettoyage quotidien des bureaux',
        'Entretien des salles de réunion',
        'Gestion des espaces de pause',
        'Nettoyage des parkings souterrains',
        'Entretien des sanitaires et vestiaires',
        'Tri et évacuation des déchets'
      ],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'industriel',
      icon: Factory,
      name: 'Industriel',
      subtitle: 'Alimentaire, pharmaceutique, automobile, textile',
      description: `Les environnements industriels requièrent des protocoles de nettoyage rigoureux et adaptés. Nos équipes maîtrisent les normes spécifiques à chaque secteur : alimentaire, pharmaceutique, automobile ou textile, avec des équipements et produits professionnels.`,
      features: [
        'Nettoyage de lignes de production',
        'Dégraissage industriel',
        'Nettoyage haute pression',
        'Traitement des sols techniques',
        'Intervention en zone contrôlée',
        'Respect des normes de sécurité'
      ],
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'evenementiel',
      icon: PartyPopper,
      name: 'Événementiel',
      subtitle: 'Salons, expositions, lieux de réception',
      description: `Pour vos événements, nous assurons une propreté parfaite avant, pendant et après. Salons professionnels, expositions, réceptions d'entreprise ou événements privés : nos équipes interviennent rapidement et efficacement pour garantir le succès de vos manifestations.`,
      features: [
        'Préparation avant événement',
        'Présence pendant la manifestation',
        'Remise en état après événement',
        'Gestion des déchets événementiels',
        'Équipes mobilisables en urgence',
        'Interventions 24h/24, 7j/7'
      ],
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'agroalimentaire',
      icon: Wheat,
      name: 'Agroalimentaire',
      subtitle: 'Normes HACCP, cuisines professionnelles, unités de production',
      description: `Le secteur agroalimentaire impose des standards d'hygiène stricts. Nos équipes sont certifiées et formées aux normes HACCP. Nous intervenons dans les cuisines professionnelles, les unités de production et les laboratoires alimentaires avec des protocoles validés.`,
      features: [
        'Certification et formation HACCP',
        'Nettoyage et désinfection alimentaire',
        'Traçabilité des interventions',
        'Produits agréés contact alimentaire',
        'Nettoyage en zone blanche',
        'Audits et contrôles réguliers'
      ],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen pt-20" data-testid="secteurs-page">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Nos secteurs d'intervention
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Une expertise adaptée à{' '}
              <span className="gradient-text">chaque secteur</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Du commerce de détail à l'industrie agroalimentaire, nous adaptons nos méthodes 
              et nos équipes aux exigences spécifiques de votre secteur d'activité.
            </p>
          </div>
        </div>
      </section>

      {/* Sectors List */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {sectors.map((sector, index) => (
              <div
                key={sector.id}
                id={sector.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                data-testid={`sector-${sector.id}`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-teal-50 flex items-center justify-center">
                      <sector.icon size={28} strokeWidth={1.5} className="text-violet-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{sector.name}</h2>
                      <p className="text-slate-500">{sector.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {sector.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {sector.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={12} className="text-teal-600" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="btn-primary inline-flex items-center gap-2"
                    data-testid={`sector-${sector.id}-cta`}
                  >
                    Demander un devis
                    <ChevronRight size={18} />
                  </Link>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-3xl overflow-hidden img-zoom aspect-[4/3]">
                    <img
                      src={sector.image}
                      alt={sector.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Votre secteur n'est pas listé ?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Contactez-nous pour discuter de vos besoins spécifiques. 
            Nous nous adaptons à tous les environnements professionnels.
          </p>
          <Link
            to="/contact"
            className="btn-violet inline-flex items-center gap-2"
            data-testid="secteurs-cta"
          >
            Contactez-nous
            <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SecteursPage;
