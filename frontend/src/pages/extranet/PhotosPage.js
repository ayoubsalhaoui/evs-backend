import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Calendar, 
  MapPin, 
  Upload, 
  X,
  ZoomIn,
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PhotosPage = () => {
  const { token } = useAuth();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    location: '',
    intervention_date: '',
    image: null
  });

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await axios.get(`${API}/photos`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPhotos(response.data);
    } catch (error) {
      console.error('Error fetching photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadData({ ...uploadData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadData.image || !uploadData.title || !uploadData.location) return;

    setUploading(true);
    try {
      await axios.post(`${API}/photos`, {
        title: uploadData.title,
        description: uploadData.description,
        location: uploadData.location,
        intervention_date: uploadData.intervention_date,
        image_data: uploadData.image
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setShowUpload(false);
      setUploadData({ title: '', description: '', location: '', intervention_date: '', image: null });
      fetchPhotos();
    } catch (error) {
      console.error('Error uploading photo:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (photoId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette photo ?')) return;

    try {
      await axios.delete(`${API}/photos/${photoId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPhotos(photos.filter(p => p.id !== photoId));
      if (selectedPhoto?.id === photoId) {
        setSelectedPhoto(null);
      }
    } catch (error) {
      console.error('Error deleting photo:', error);
    }
  };

  const openPhotoViewer = async (photo) => {
    try {
      const response = await axios.get(`${API}/photos/${photo.id}/image`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSelectedPhoto({ ...photo, imageData: response.data.image_data });
    } catch (error) {
      console.error('Error loading photo:', error);
    }
  };

  const navigatePhoto = (direction) => {
    const currentIndex = photos.findIndex(p => p.id === selectedPhoto?.id);
    let newIndex;
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : photos.length - 1;
    } else {
      newIndex = currentIndex < photos.length - 1 ? currentIndex + 1 : 0;
    }
    openPhotoViewer(photos[newIndex]);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div data-testid="photos-page">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Photos des passages</h1>
          <p className="text-slate-600">Consultez les photos de nos interventions dans vos locaux.</p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center gap-2"
          data-testid="upload-photo-btn"
        >
          <Upload size={18} strokeWidth={1.5} />
          Ajouter une photo
        </button>
      </div>

      {/* Photos Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="spinner" />
        </div>
      ) : photos.length === 0 ? (
        <div className="dashboard-card text-center py-16" data-testid="no-photos">
          <ImageIcon size={48} strokeWidth={1} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune photo</h3>
          <p className="text-slate-500 mb-6">
            Les photos de nos interventions apparaîtront ici.
          </p>
          <button
            onClick={() => setShowUpload(true)}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Upload size={18} />
            Ajouter une photo
          </button>
        </div>
      ) : (
        <div className="photo-grid" data-testid="photos-grid">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 card-hover"
              data-testid={`photo-${photo.id}`}
            >
              {/* Placeholder for photo thumbnail */}
              <div 
                className="aspect-[4/3] bg-slate-100 cursor-pointer relative"
                onClick={() => openPhotoViewer(photo)}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon size={48} className="text-slate-300" />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn size={32} className="text-white" />
                </div>
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-2 truncate">{photo.title}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                  <MapPin size={14} strokeWidth={1.5} />
                  <span className="truncate">{photo.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar size={14} strokeWidth={1.5} />
                  <span>{formatDate(photo.intervention_date)}</span>
                </div>
              </div>

              {/* Delete button */}
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(photo.id); }}
                className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 text-slate-600 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Supprimer"
                data-testid={`delete-photo-${photo.id}`}
              >
                <Trash2 size={18} strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Photo Viewer Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setSelectedPhoto(null)}
          data-testid="photo-viewer"
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
          >
            <X size={24} />
          </button>

          {/* Navigation */}
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); navigatePhoto('prev'); }}
                className="absolute left-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); navigatePhoto('next'); }}
                className="absolute right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div 
            className="max-w-4xl max-h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedPhoto.imageData ? (
              <img
                src={selectedPhoto.imageData}
                alt={selectedPhoto.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            ) : (
              <div className="w-96 h-64 bg-slate-800 rounded-lg flex items-center justify-center">
                <div className="spinner" />
              </div>
            )}
            <div className="mt-4 text-center text-white">
              <h3 className="text-xl font-semibold mb-1">{selectedPhoto.title}</h3>
              {selectedPhoto.description && (
                <p className="text-white/70 mb-2">{selectedPhoto.description}</p>
              )}
              <div className="flex items-center justify-center gap-4 text-sm text-white/60">
                <span className="flex items-center gap-1">
                  <MapPin size={14} /> {selectedPhoto.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {formatDate(selectedPhoto.intervention_date)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" data-testid="upload-photo-modal">
          <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Ajouter une photo</h2>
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
                  Titre *
                </label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                  required
                  className="form-input"
                  placeholder="Ex: Nettoyage bureaux 3ème étage"
                  data-testid="photo-title"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Lieu *
                </label>
                <input
                  type="text"
                  value={uploadData.location}
                  onChange={(e) => setUploadData({ ...uploadData, location: e.target.value })}
                  required
                  className="form-input"
                  placeholder="Ex: Siège social - Paris"
                  data-testid="photo-location"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date d'intervention *
                </label>
                <input
                  type="date"
                  value={uploadData.intervention_date}
                  onChange={(e) => setUploadData({ ...uploadData, intervention_date: e.target.value })}
                  required
                  className="form-input"
                  data-testid="photo-date"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>
                <textarea
                  value={uploadData.description}
                  onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                  className="form-input resize-none"
                  rows={3}
                  placeholder="Détails supplémentaires..."
                  data-testid="photo-description"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Photo *
                </label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-violet-400 transition-colors">
                  <input
                    type="file"
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                    id="photo-upload"
                    data-testid="photo-file"
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    {uploadData.image ? (
                      <div className="relative">
                        <img
                          src={uploadData.image}
                          alt="Preview"
                          className="max-h-48 mx-auto rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={(e) => { e.preventDefault(); setUploadData({ ...uploadData, image: null }); }}
                          className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <ImageIcon size={32} className="mx-auto text-slate-400 mb-2" />
                        <p className="text-slate-600">Cliquez pour sélectionner une image</p>
                        <p className="text-sm text-slate-400 mt-1">JPG, PNG, WEBP</p>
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
                  disabled={uploading || !uploadData.image}
                  className="btn-primary flex-1"
                  data-testid="photo-submit"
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

export default PhotosPage;
