import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    company: '',
    email: '',
    phone: '',
    sector: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const sectors = [
    'Commerce / Retail',
    'Luxe / Prestige',
    'Tertiaire / Bureaux',
    'Industriel',
    'Événementiel',
    'Agroalimentaire',
    'Autre'
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      value: '01 84 16 03 05',
      link: 'tel:+33184160305'
    },
    {
      icon: Mail,
      title: 'Email commercial',
      value: 'commerce@evsservices.fr',
      link: 'mailto:commerce@evsservices.fr'
    },
    {
      icon: MapPin,
      title: 'Zone d\'intervention',
      value: 'Partout en France',
      link: null
    },
    {
      icon: Clock,
      title: 'Disponibilité',
      value: 'Lundi - Samedi',
      link: null
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post(`${API}/contact`, formData);
      setSuccess(true);
      setFormData({
        first_name: '',
        last_name: '',
        company: '',
        email: '',
        phone: '',
        sector: '',
        message: ''
      });
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      console.error('Contact form error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20" data-testid="contact-page">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-widest text-violet-600 mb-4 block">
              Contact
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Demandez votre{' '}
              <span className="gradient-text">devis gratuit</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Réponse sous 24h. Nos équipes sont disponibles du lundi au samedi 
              pour étudier votre besoin et vous proposer la meilleure solution.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
                Nos coordonnées
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {contactInfo.map((info, index) => (
                  <div
                    key={info.title}
                    className="bg-white rounded-2xl p-6 border border-slate-100 card-hover"
                  >
                    <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mb-4">
                      <info.icon size={24} strokeWidth={1.5} className="text-violet-600" />
                    </div>
                    <div className="text-sm text-slate-500 mb-1">{info.title}</div>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-lg font-semibold text-slate-900 hover:text-violet-600 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-lg font-semibold text-slate-900">{info.value}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Map or Image */}
              <div className="rounded-2xl overflow-hidden h-64">
                <img
                  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80"
                  alt="Bureaux EVS Services"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                  Devis gratuit
                </h2>
                <p className="text-slate-600 mb-8">
                  Remplissez le formulaire — réponse garantie sous 24h.
                </p>

                {success ? (
                  <div className="text-center py-12" data-testid="contact-success">
                    <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-teal-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      Message envoyé !
                    </h3>
                    <p className="text-slate-600 mb-6">
                      Merci pour votre demande. Nous vous recontacterons dans les plus brefs délais.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="btn-secondary"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} data-testid="contact-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          name="first_name"
                          value={formData.first_name}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="Jean"
                          data-testid="input-firstname"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          name="last_name"
                          value={formData.last_name}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="Dupont"
                          data-testid="input-lastname"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Société *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="Nom de votre entreprise"
                        data-testid="input-company"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="jean@entreprise.fr"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Téléphone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="form-input"
                          placeholder="01 23 45 67 89"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Secteur d'activité *
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleChange}
                        required
                        className="form-input"
                        data-testid="select-sector"
                      >
                        <option value="">Sélectionnez votre secteur</option>
                        {sectors.map((sector) => (
                          <option key={sector} value={sector}>{sector}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Votre besoin *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="form-input resize-none"
                        placeholder="Décrivez votre besoin en nettoyage..."
                        data-testid="textarea-message"
                      />
                    </div>

                    {error && (
                      <div className="mb-4 p-4 rounded-xl bg-red-50 text-red-600 text-sm" data-testid="contact-error">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                      data-testid="submit-btn"
                    >
                      {loading ? (
                        <>
                          <div className="spinner w-5 h-5" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          Envoyer ma demande
                          <Send size={18} strokeWidth={1.5} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
