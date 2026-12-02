import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Pencil,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BIRTHDAY_CONFIG, GalleryCategory, MemoryPhoto } from '../../config/birthdayConfig';
import { CharacterArt } from '../illustrations/CharacterArt';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Our favourite moments',
  'Little adventures',
  'Beautiful memories',
  'My favourite pictures of you',
  'Nick and Judy moments',
];

const STORAGE_KEY = 'little_world_custom_gallery_v1';

interface Chapter6MemoryLaneProps {
  onPhotosUpdate?: (photos: MemoryPhoto[]) => void;
}

export const Chapter6MemoryLane: React.FC<Chapter6MemoryLaneProps> = ({ onPhotosUpdate }) => {
  const [photos, setPhotos] = useState<MemoryPhoto[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, Partial<MemoryPhoto>>;
        return BIRTHDAY_CONFIG.galleryPhotos.map((item) => ({
          ...item,
          ...(parsed[item.id] || {}),
        }));
      }
    } catch {
      // Ignore storage errors
    }
    return BIRTHDAY_CONFIG.galleryPhotos;
  });

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [editingCaptionId, setEditingCaptionId] = useState<string | null>(null);
  const [captionDraft, setCaptionDraft] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    onPhotosUpdate?.(photos);
    try {
      const overrides: Record<string, Partial<MemoryPhoto>> = {};
      photos.forEach((p, idx) => {
        const base = BIRTHDAY_CONFIG.galleryPhotos[idx];
        if (base && (p.imageUrl !== base.imageUrl || p.caption !== base.caption)) {
          overrides[p.id] = { imageUrl: p.imageUrl, caption: p.caption };
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore quota errors
    }
  }, [photos, onPhotosUpdate]);

  const filteredPhotos =
    activeCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const handleFileUpload = (id: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFailedImages((prev) => ({ ...prev, [id]: false }));
        setPhotos((prev) =>
          prev.map((p) => (p.id === id ? { ...p, imageUrl: reader.result as string } : p))
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCaption = (id: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, caption: captionDraft } : p))
    );
    setEditingCaptionId(null);
  };

  const openLightbox = (index: number) => {
    setZoomed(false);
    setLightboxIndex(index);
  };

  const navigateLightbox = (dir: -1 | 1) => {
    if (lightboxIndex === null) return;
    setZoomed(false);
    setLightboxIndex((lightboxIndex + dir + filteredPhotos.length) % filteredPhotos.length);
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="chapter-6"
      className="bg-gradient-to-b from-[#18283E] via-[#243C59] to-[#18283E] px-4 py-20 text-[#F8F4E9] sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E9AD48] uppercase">
            Chapter 06 · Scrapbook Memory Lane
          </p>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-[#F8F4E9] sm:text-4xl md:text-5xl">
            Every Nick and Judy Has Their Own Carrot Pen.
            <span className="block text-[#E9AD48]">We Have Our Memories.</span>
          </h2>

          <div className="mt-6 space-y-3 text-sm leading-relaxed text-[#F3E4CA] sm:text-base">
            <p>
              Judy and Nick have their carrot pen — a little object that carries so much meaning for them.
            </p>
            <p className="font-serif text-lg font-semibold text-[#E8A6A6]">
              We have something different. We have moments.
            </p>
            <p>
              The moments we&apos;ve spent together, the little experiences, the laughter, the conversations and the
              times when you&apos;ve taken care of me.
            </p>
            <p>
              Whenever I think about those memories, I feel incredibly lucky to have experienced them with you.
              These are the things I want to preserve.
            </p>
          </div>
        </motion.div>

        {/* Interactive Category Filter Buttons */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeCategory === cat
                  ? 'bg-[#F28C28] text-[#18283E] shadow-md'
                  : 'border border-[#E9D5AD]/25 bg-[#18283E]/60 text-[#F3E4CA] hover:border-[#E9AD48]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Scrapbook Masonry Grid */}
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((item, idx) => {
            const hasValidImage = Boolean(item.imageUrl && !failedImages[item.id]);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                className="break-inside-avoid rounded-3xl border border-[#E9D5AD]/30 bg-[#F8F4E9] p-3.5 text-[#18283E] shadow-scrapbook"
              >
                <div className="group relative overflow-hidden rounded-2xl bg-[#F3E4CA]">
                  {hasValidImage ? (
                    <button
                      type="button"
                      onClick={() => openLightbox(idx)}
                      className="block w-full focus:outline-none"
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                        className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>
                  ) : item.illustrationScene ? (
                    <button
                      type="button"
                      onClick={() => openLightbox(idx)}
                      className="block w-full p-2 focus:outline-none"
                      aria-label={`View ${item.title}`}
                    >
                      <CharacterArt scene={item.illustrationScene} className="mx-auto" />
                    </button>
                  ) : (
                    <div
                      onClick={() => openLightbox(idx)}
                      className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center border-2 border-dashed border-[#D66A32]/40 p-6 text-center"
                    >
                      <Camera className="mb-2 h-9 w-9 text-[#D66A32]" />
                      <p className="font-serif text-base font-bold text-[#243C59]">{item.title}</p>
                      <p className="mt-1 text-xs text-[#A94727]">{item.category}</p>
                      <p className="mt-3 text-[11px] text-[#243C59]/75">
                        Add your photo via <code className="font-mono">birthdayConfig.ts</code> or upload below
                      </p>
                    </div>
                  )}

                  <label
                    className="absolute bottom-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#18283E]/85 px-3 py-1.5 text-[11px] font-semibold text-[#F8F4E9] shadow backdrop-blur-sm transition hover:bg-[#F28C28] hover:text-[#18283E]"
                    title="Upload or replace photo"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>{hasValidImage ? 'Replace' : 'Add Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFileUpload(item.id, e.target.files?.[0])}
                    />
                  </label>
                </div>

                <div className="px-1.5 pb-1 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wider text-[#A94727] uppercase">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCaptionId(item.id);
                        setCaptionDraft(item.caption);
                      }}
                      aria-label={`Edit caption for ${item.title}`}
                      className="rounded-full p-1 text-[#243C59]/60 hover:bg-[#F3E4CA] hover:text-[#A94727]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-1 font-serif text-base font-bold text-[#243C59]">{item.title}</h3>

                  {editingCaptionId === item.id ? (
                    <div className="mt-2 space-y-2">
                      <textarea
                        value={captionDraft}
                        onChange={(e) => setCaptionDraft(e.target.value)}
                        rows={2}
                        className="w-full rounded-xl border border-[#243C59]/30 bg-white p-2 text-xs text-[#18283E] focus:border-[#F28C28] focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingCaptionId(null)}
                          className="rounded-lg px-2.5 py-1 text-xs text-[#243C59]"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveCaption(item.id)}
                          className="rounded-lg bg-[#315A45] px-3 py-1 text-xs font-semibold text-white"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1 font-hand text-lg leading-snug text-[#A94727]">{item.caption}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Zoom & Swipe */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 50) navigateLightbox(-1);
              if (diff < -50) navigateLightbox(1);
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#18283E]/95 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col items-center rounded-3xl border border-[#E9D5AD]/25 bg-[#18283E] p-4 sm:p-6"
            >
              <div className="mb-3 flex w-full items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-[#E9AD48] uppercase tabular-nums">
                  {activePhoto.category} · {lightboxIndex! + 1} / {filteredPhotos.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    className="rounded-full bg-[#243C59] p-2 text-[#F8F4E9] hover:bg-[#F28C28] hover:text-[#18283E]"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close lightbox"
                    className="rounded-full bg-[#243C59] p-2 text-[#F8F4E9] hover:bg-[#D66A32]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex max-h-[62vh] w-full items-center justify-center overflow-auto rounded-2xl bg-[#243C59]/40 p-2">
                {activePhoto.imageUrl && !failedImages[activePhoto.id] ? (
                  <img
                    src={activePhoto.imageUrl}
                    alt={activePhoto.title}
                    referrerPolicy="no-referrer"
                    onClick={() => setZoomed((z) => !z)}
                    className={`max-h-[58vh] cursor-zoom-in rounded-xl object-contain transition-transform duration-300 ${
                      zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                    }`}
                  />
                ) : activePhoto.illustrationScene ? (
                  <div className={`transition-transform duration-300 ${zoomed ? 'scale-110' : 'scale-100'}`}>
                    <CharacterArt scene={activePhoto.illustrationScene} />
                  </div>
                ) : (
                  <div className="flex h-64 w-full flex-col items-center justify-center text-center">
                    <Camera className="mb-2 h-12 w-12 text-[#E9AD48]" />
                    <p className="font-serif text-lg text-[#F8F4E9]">{activePhoto.title}</p>
                    <p className="mt-1 text-xs text-[#D9D9D5]">
                      Upload your photo on the gallery card to preview it here.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Previous memory"
                  className="rounded-full bg-[#243C59] p-2.5 text-[#F8F4E9] hover:bg-[#F28C28] hover:text-[#18283E]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="text-center">
                  <h4 className="font-serif text-lg font-bold text-[#E9AD48]">{activePhoto.title}</h4>
                  <p className="font-hand text-xl text-[#F3E4CA]">{activePhoto.caption}</p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Next memory"
                  className="rounded-full bg-[#243C59] p-2.5 text-[#F8F4E9] hover:bg-[#F28C28] hover:text-[#18283E]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
