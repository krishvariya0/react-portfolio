//
import { useEffect, useRef, useState } from 'react';
import './Image.css';

const generateSrcSet = (src) => {
  if (!src.startsWith('/')) return src;
  
  const fileName = src.split('/').pop();
  const basePath = src.substring(0, src.lastIndexOf('/'));
  return {
    webp: `${basePath}/${fileName.replace(/\.(jpg|jpeg|png)$/, '.webp')}`,
    original: src,
    small: `${basePath}/small-${fileName}`,
    medium: `${basePath}/medium-${fileName}`,
    large: `${basePath}/large-${fileName}`
  };
};

function Image({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  priority = false,
  objectFit = 'cover',
  objectPosition = 'center',
  onClick,
  ...props
}) {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  const sources = generateSrcSet(src);
  const isLocalImage = src.startsWith('/');

  useEffect(() => {
    if (!imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (!priority) {
      observer.observe(imgRef.current);
    } else {
      imgRef.current.classList.add('loaded');
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [priority]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setError(true);
  };

  const imageStyles = {
    objectFit,
    objectPosition,
    width: width || '100%',
    height: height || '100%'
  };

  return (
    <div 
      className={`image-wrapper ${className} ${isLoaded ? 'loaded' : ''} ${error ? 'error' : ''}`}
      style={{ width, height }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <picture>
        {isLocalImage && (
          <>
            <source
              type="image/webp"
              srcSet={`${sources.webp} 1x, ${sources.webp} 2x`}
            />
            <source
              type="image/jpeg"
              srcSet={`${sources.small} 300w, ${sources.medium} 768w, ${sources.large} 1280w`}
              sizes="(max-width: 300px) 300px, (max-width: 768px) 768px, 1280px"
            />
          </>
        )}
        <img
          ref={imgRef}
          src={sources.original}
          alt={alt}
          className="image"
          loading={priority ? 'eager' : loading}
          onLoad={handleLoad}
          onError={handleError}
          style={imageStyles}
          width={width}
          height={height}
          {...props}
        />
      </picture>
      {!isLoaded && !error && <div className="image-placeholder shimmer" />}
      {error && (
        <div className="image-error">
          <span>Failed to load image</span>
        </div>
      )}
    </div>
  );
}

// PropTypes removed to resolve import issues

export default Image;
