import { useState } from 'react';

interface ScarfGalleryProps {
  productName: string;
  color?: string;
  image?: string;
}

const ScarfGallery = ({ productName, color = 'bg-primary/20', image }: ScarfGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  
  // Placeholder images with varying colors for variety
  const thumbnails = [
    { id: 0, color: color, isMain: true },
    { id: 1, color: 'bg-muted', isMain: false },
    { id: 2, color: 'bg-secondary/20', isMain: false },
  ];

  return (
    <div className="flex gap-4">
      {/* Thumbnails Column */}
      <div className="flex flex-col gap-4">
        {thumbnails.map((thumb, index) => (
          <button
            key={thumb.id}
            onClick={() => setSelectedImage(index)}
            className={`w-20 h-20 rounded-lg border-2 transition-colors flex items-center justify-center overflow-hidden ${
              selectedImage === index
                ? 'border-primary'
                : 'border-border hover:border-primary/50'
            }`}
          >
            {thumb.isMain && image ? (
              <img 
                src={image} 
                alt={`${productName} thumbnail`} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className={`w-full h-full ${thumb.color} flex items-center justify-center`}>
                <span className="text-[10px] text-muted-foreground">
                  {index + 1}
                </span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div 
        className={`flex-1 aspect-[3/4] rounded-lg border border-border overflow-hidden transition-colors ${!image && selectedImage === 0 ? '' : (thumbnails[selectedImage]?.color || color)}`}
      >
        {selectedImage === 0 && image ? (
          <img 
            src={image} 
            alt={productName} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${thumbnails[selectedImage]?.color || color}`}>
            <span className="text-muted-foreground text-center px-8 font-medium">
              {productName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScarfGallery;
