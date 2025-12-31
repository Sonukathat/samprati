
import React, { useState } from 'react';
import { GALLERY } from '../constants';
import { X, Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(GALLERY.map(img => img.category)))];
  const filteredGallery = filter === 'All' ? GALLERY : GALLERY.filter(img => img.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white py-16 border-b text-center">
        <h1 className="text-5xl font-serif font-bold text-slate-900 mb-4">Our Gallery</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Capturing moments of change, joy, and the reality of our mission on the ground.</p>
      </section>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === cat ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map(img => (
            <div
              key={img.id}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-white cursor-pointer"
              onClick={() => setSelectedImage(img.url)}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                <Maximize2 className="text-white w-10 h-10 mb-2" />
                <span className="text-white font-bold">{img.title}</span>
                <span className="text-white/70 text-sm">{img.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-white hover:text-amber-500"
          >
            <X className="w-10 h-10" />
          </button>
          <img
            src={selectedImage}
            alt="Fullscreen"
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl animate-in zoom-in duration-300"
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
