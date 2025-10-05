import { useState, useEffect, useRef } from "react";

const Poems = () => {
  const [selectedImage, setSelectedImage] = useState('');
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sort images in latest order (54 to 1)
  const imageNumbers = Array.from({ length: 54 }, (_, i) => 54 - i);

  useEffect(() => {
    // Create intersection observer for lazy loading
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageNumber = parseInt(entry.target.getAttribute('data-image-number') || '0');
            setVisibleImages(prev => new Set([...prev, imageNumber]));
            // Stop observing this element once it's loaded
            if (observerRef.current) {
              observerRef.current.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '100px'
      }
    );

    // Observe all image containers
    imageRefs.current.forEach((ref) => {
      if (ref && observerRef.current) {
        observerRef.current.observe(ref);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Pre-load first 12 images (2 rows on mobile, 3 rows on tablet, 4 rows on desktop)
  useEffect(() => {
    const firstBatch = imageNumbers.slice(0, 12);
    setVisibleImages(prev => new Set([...prev, ...firstBatch]));
  }, []);

  const handleImageLoad = (imageNumber: number) => {
    setLoadedImages(prev => new Set([...prev, imageNumber]));
  };

  return (
    <div className="container mx-auto px-4 font-inter sm:px-6 md:px-8 lg:px-12">
      <div className="mx-auto max-w-[850px] space-y-4 pb-4 pt-[100px] sm:space-y-5 sm:pb-6 sm:pt-[120px] md:pb-20 md:pt-[150px]">
        
        {/* Grid of Images */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {imageNumbers.map((imageNumber, index) => (
            <div
              key={imageNumber}
              ref={(el) => {
                imageRefs.current[index] = el;
              }}
              data-image-number={imageNumber}
              className="transform overflow-hidden rounded-2xl shadow-md transition duration-300 hover:scale-105 cursor-pointer bg-gray-200 min-h-[200px] flex items-center justify-center"
              onClick={() => setSelectedImage(`/poems/${imageNumber}.png`)}
            >
              {visibleImages.has(imageNumber) ? (
                <img
                  src={`/poems/${imageNumber}.png`}
                  alt={`Gallery ${imageNumber}`}
                  className={`h-full w-full object-cover transition-opacity duration-300 ${
                    loadedImages.has(imageNumber) ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(imageNumber)}
                />
              ) : (
                <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
                  <div className="text-gray-400 text-sm">Loading...</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 w-screen h-screen !mt-0">
            <div className="relative max-w-4xl w-full p-4">
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage('')}
                className="absolute -top-4 -right-4 rounded-full bg-white shadow-md hover:bg-gray-200 w-8 h-8"
              >
                ✕
              </button>

              {/* Full Image */}
              <img
                src={selectedImage}
                alt="Full View"
                className="w-full rounded-lg object-contain max-h-[90vh]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Poems;
