'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ProductImage } from '@/lib/catalog';

export function Gallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];
  return (
    <div className="gallery">
      <div className="gallery__main">
        <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="(min-width: 990px) 55vw, 100vw" priority />
      </div>
      {images.length > 1 && (
        <ul className="gallery__thumbs" aria-label="Images du produit">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                className="gallery__thumb"
                aria-label={`Afficher l’image ${index + 1} : ${image.alt}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
              >
                <Image src={image.src} alt="" width={image.width} height={image.height} sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
