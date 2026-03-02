import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Image, Clock, ChevronRight, Phone, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DashboardPage = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({ documents: 0, photos: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [docsRes, photosRes] = await Promise.all([
        axios.get(`${API}/documents`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API}/photos`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setStats({
        documents: docsRes.data.length,
        photos: photosRes.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    {
      title: 'Documents',
      description: 'Accédez à vos contrats, devis et factures',
      icon: FileText,
      path: '/extranet/documents',
      count: stats.documents
    },
    {
      title: 'Photos des passages',
      description: 'Consultez les photos de nos interventions',
      icon: Image,
      path: '/extranet/photos',
      count: stats.photos
    }
  ];

  return (
    <div data-testid="dashboard-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
          Bonjour, {user?.contact_name} !
        </h1>
        <p className="text-slate-600">
          Bienvenue dans votre espace client EVS Services.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {quickLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="dashboard-card group hover:border-violet-200 transition-colors"
            data-testid={`quick-link-${link.title.toLowerCase().replace(/\s/g, '-')}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                  <link.icon size={28} strokeWidth={1.5} className="text-violet-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">{link.title}</h3>
                  <p className="text-sm text-slate-500">{link.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-900">
                  {loading ? '-' : link.count}
                </span>
                <ChevronRight size={20} className="text-slate-400 group-hover:text-violet-600 transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Company Info Card */}
      <div className="dashboard-card mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Informations de votre compte</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-sm text-slate-500 mb-1">Entreprise</div>
            <div className="font-medium text-slate-900">{user?.company_name}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500 mb-1">Contact</div>
            <div className="font-medium text-slate-900">{user?.contact_name}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500 mb-1">Email</div>
            <div className="font-medium text-slate-900">{user?.email}</div>
          </div>
          <div>
            <div className="text-sm text-slate-500 mb-1">Téléphone</div>
            <div className="font-medium text-slate-900">{user?.phone || 'Non renseigné'}</div>
          </div>
        </div>
      </div>

      {/* Contact Support */}
      <div className="dashboard-card bg-gradient-to-br from-violet-50 to-teal-50 border-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Besoin d'aide ?</h2>
            <p className="text-slate-600">
              Notre équipe est disponible pour répondre à toutes vos questions.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:+33184160305"
              className="btn-secondary flex items-center justify-center gap-2"
              data-testid="contact-phone"
            >
              <Phone size={18} strokeWidth={1.5} />
              01 84 16 03 05
            </a>
            <a
              href="mailto:commerce@evsservices.fr"
              className="btn-primary flex items-center justify-center gap-2"
              data-testid="contact-email"
            >
              <Mail size={18} strokeWidth={1.5} />
              Nous écrire
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
