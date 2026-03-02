import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  Trash2, 
  Upload, 
  File, 
  FileCheck,
  Filter,
  Search,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DocumentsPage = () => {
  const { token } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    document_type: 'contract',
    file: null
  });

  const documentTypes = [
    { value: 'all', label: 'Tous les documents' },
    { value: 'contract', label: 'Contrats' },
    { value: 'quote', label: 'Devis' },
    { value: 'invoice', label: 'Factures' }
  ];

  const typeLabels = {
    contract: { label: 'Contrat', color: 'bg-blue-100 text-blue-700' },
    quote: { label: 'Devis', color: 'bg-amber-100 text-amber-700' },
    invoice: { label: 'Facture', color: 'bg-green-100 text-green-700' }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(`${API}/documents`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDocuments(response.data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadData({ ...uploadData, file: reader.result, fileName: file.name });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadData.file || !uploadData.title) return;

    setUploading(true);
    try {
      await axios.post(`${API}/documents`, {
        title: uploadData.title,
        document_type: uploadData.document_type,
        file_data: uploadData.file,
        file_name: uploadData.fileName
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setShowUpload(false);
      setUploadData({ title: '', document_type: 'contract', file: null });
      fetchDocuments();
    } catch (error) {
      console.error('Error uploading document:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (docId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce document ?')) return;

    try {
      await axios.delete(`${API}/documents/${docId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDocuments(documents.filter(d => d.id !== docId));
    } catch (error) {
      console.error('Error deleting document:', error);
    }
  };

  const handleDownload = async (doc) => {
    try {
      const response = await axios.get(`${API}/documents/${doc.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const link = document.createElement('a');
      link.href = response.data.file_data;
      link.download = doc.file_name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading document:', error);
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesFilter = filter === 'all' || doc.document_type === filter;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div data-testid="documents-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Documents</h1>
          <p className="text-slate-600">Gérez vos contrats, devis et factures.</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center gap-2"
          data-testid="upload-btn"
        >
          <Upload size={18} strokeWidth={1.5} />
          Ajouter un document
        </button>
      </div>

      {/* Filters */}
      <div className="dashboard-card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un document..."
              className="form-input pl-12"
              data-testid="search-input"
            />
          </div>
          
          {/* Filter */}
          <div className="flex gap-2">
            {documentTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setFilter(type.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === type.value
                    ? 'bg-violet-100 text-violet-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                data-testid={`filter-${type.value}`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Documents List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="spinner" />
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className="dashboard-card text-center py-16" data-testid="no-documents">
          <FileText size={48} strokeWidth={1} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun document</h3>
          <p className="text-slate-500 mb-6">
            {searchQuery || filter !== 'all'
              ? 'Aucun document ne correspond à votre recherche.'
              : 'Vous n\'avez pas encore de documents.'}
          </p>
          {!searchQuery && filter === 'all' && (
            <button
              onClick={() => setShowUpload(true)}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Upload size={18} />
              Ajouter votre premier document
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3" data-testid="documents-list">
          {filteredDocuments.map((doc) => (
            <div
              key={doc.id}
              className="dashboard-card flex flex-col md:flex-row md:items-center justify-between gap-4"
              data-testid={`document-${doc.id}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  <File size={24} strokeWidth={1.5} className="text-slate-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{doc.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeLabels[doc.document_type]?.color}`}>
                      {typeLabels[doc.document_type]?.label}
                    </span>
                    <span className="text-sm text-slate-500">{formatDate(doc.created_at)}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(doc)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
                  title="Télécharger"
                  data-testid={`download-${doc.id}`}
                >
                  <Download size={20} strokeWidth={1.5} />
                </button>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="p-2 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-colors"
                  title="Supprimer"
                  data-testid={`delete-${doc.id}`}
                >
                  <Trash2 size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" data-testid="upload-modal">
          <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Ajouter un document</h2>
              <button
                onClick={() => setShowUpload(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpload}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Titre du document *
                </label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                  required
                  className="form-input"
                  placeholder="Ex: Contrat de maintenance 2024"
                  data-testid="upload-title"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Type de document *
                </label>
                <select
                  value={uploadData.document_type}
                  onChange={(e) => setUploadData({ ...uploadData, document_type: e.target.value })}
                  className="form-input"
                  data-testid="upload-type"
                >
                  <option value="contract">Contrat</option>
                  <option value="quote">Devis</option>
                  <option value="invoice">Facture</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Fichier *
                </label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-violet-400 transition-colors">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                    className="hidden"
                    id="file-upload"
                    data-testid="upload-file"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {uploadData.fileName ? (
                      <div className="flex items-center justify-center gap-2 text-violet-600">
                        <FileCheck size={24} />
                        <span className="font-medium">{uploadData.fileName}</span>
                      </div>
                    ) : (
                      <>
                        <Upload size={32} className="mx-auto text-slate-400 mb-2" />
                        <p className="text-slate-600">Cliquez pour sélectionner un fichier</p>
                        <p className="text-sm text-slate-400 mt-1">PDF, DOC, XLS, JPG, PNG</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowUpload(false)}
                  className="btn-secondary flex-1"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={uploading || !uploadData.file}
                  className="btn-primary flex-1"
                  data-testid="upload-submit"
                >
                  {uploading ? 'Envoi...' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentsPage;
