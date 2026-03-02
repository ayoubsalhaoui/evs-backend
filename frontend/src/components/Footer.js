import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white" data-testid="footer">
      {/* CTA Section */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Un espace propre, <span className="gradient-text">c'est à portée d'appel.</span>
              </h2>
              <p className="text-slate-400 text-lg">
                Contactez-nous pour un devis personnalisé gratuit.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+33184160305"
                className="btn-violet flex items-center gap-2"
                data-testid="footer-phone"
              >
                <Phone size={18} strokeWidth={1.5} />
                01 84 16 03 05
              </a>
              <Link
                to="/contact"
                className="btn-secondary flex items-center gap-2"
                data-testid="footer-contact"
              >
                Demander un devis
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">EVS Services</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Votre partenaire propreté depuis plus de 15 ans. Spécialiste du nettoyage professionnel pour tous secteurs d'activité.
            </p>
            <div className="flex flex-col gap-3 text-slate-400">
              <a href="tel:+33184160305" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone size={18} strokeWidth={1.5} />
                01 84 16 03 05
              </a>
              <a href="mailto:commerce@evsservices.fr" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail size={18} strokeWidth={1.5} />
                commerce@evsservices.fr
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={18} strokeWidth={1.5} />
                Interventions partout en France
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Navigation</h3>
            <ul className="space-y-3">
              {[
                { name: 'Accueil', path: '/' },
                { name: 'Secteurs', path: '/secteurs' },
                { name: 'Services', path: '/services' },
                { name: 'À propos', path: '/a-propos' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Secteurs</h3>
            <ul className="space-y-3">
              {[
                'Commerce & Retail',
                'Luxe & Prestige',
                'Tertiaire & Bureaux',
                'Industriel',
                'Événementiel',
                'Agroalimentaire',
              ].map((sector) => (
                <li key={sector}>
                  <Link
                    to="/secteurs"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {sector}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Nettoyage courant',
                'Entretien régulier',
                'Remise en état',
                'Nettoyage de vitrerie',
                'Vitrerie sur corde',
                'Petite maintenance',
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} EVS Services. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <Link to="/mentions-legales" className="hover:text-white transition-colors">
                Mentions légales
              </Link>
              <Link to="/politique-confidentialite" className="hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
