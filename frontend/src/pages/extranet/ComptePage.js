import React, { useState } from 'react';
import { User, Building2, Mail, Phone, Save, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ComptePage = () => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, this would update the user profile
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div data-testid="compte-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Mon compte</h1>
        <p className="text-slate-600">Gérez les informations de votre compte client.</p>
      </div>

      {/* Profile Card */}
      <div className="dashboard-card mb-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {user?.company_name?.charAt(0) || 'E'}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{user?.company_name}</h2>
            <p className="text-slate-500">Client EVS Services</p>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <Building2 size={16} strokeWidth={1.5} />
                Nom de l'entreprise
              </label>
              <input
                type="text"
                defaultValue={user?.company_name}
                className="form-input"
                data-testid="input-company"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <User size={16} strokeWidth={1.5} />
                Nom du contact
              </label>
              <input
                type="text"
                defaultValue={user?.contact_name}
                className="form-input"
                data-testid="input-contact"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <Mail size={16} strokeWidth={1.5} />
                Email
              </label>
              <input
                type="email"
                defaultValue={user?.email}
                className="form-input"
                disabled
                data-testid="input-email"
              />
              <p className="text-xs text-slate-500 mt-1">L'email ne peut pas être modifié</p>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <Phone size={16} strokeWidth={1.5} />
                Téléphone
              </label>
              <input
                type="tel"
                defaultValue={user?.phone}
                className="form-input"
                placeholder="01 23 45 67 89"
                data-testid="input-phone"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
            {saved && (
              <div className="flex items-center gap-2 text-teal-600" data-testid="save-success">
                <CheckCircle size={18} />
                <span>Modifications enregistrées</span>
              </div>
            )}
            <button
              type="submit"
              className="btn-primary flex items-center gap-2 ml-auto"
              data-testid="save-btn"
            >
              <Save size={18} strokeWidth={1.5} />
              Enregistrer
            </button>
          </div>
        </form>
      </div>

      {/* Account Info */}
      <div className="dashboard-card">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Informations du compte</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-slate-600">Date de création</span>
            <span className="font-medium text-slate-900">
              {user?.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }) : '-'}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <span className="text-slate-600">Statut du compte</span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-teal-100 text-teal-700">
              Actif
            </span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-slate-600">ID Client</span>
            <span className="font-mono text-sm text-slate-500">{user?.id?.slice(0, 8) || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComptePage;
