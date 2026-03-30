import { useState } from 'react';

interface ProductGalleryProps {
  productName: string;
  image?: string;
  images?: string[];
}

const ProductGallery = ({ productName, image, images }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(0);

  // Use images array if available, otherwise fall back to single image
  const allImages = images && images.length > 0 ? images : image ? [image] : [];

  return (
    <div className="flex gap-4">
      {/* Thumbnails Column */}
      {allImages.length > 1 && (
        <div className="flex flex-col gap-4">
          {allImages.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`w-20 h-20 rounded-lg border-2 transition-colors flex items-center justify-center overflow-hidden ${
                selectedImage === index
                  ? 'border-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image */}
      <div className="flex-1 aspect-[3/4] rounded-lg border border-border overflow-hidden">
        {allImages[selectedImage] ? (
          <img
            src={allImages[selectedImage]}
            alt={productName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-muted-foreground text-center px-8 font-medium">
              {productName}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductGallery;
