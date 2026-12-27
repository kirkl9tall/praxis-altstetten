import { getImageProps } from 'next/image';

/* The photo at 24px, inside the page itself: fills the circle until the photo is there */
const PREVIEW = 'data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAADQBACdASoYABgAPt1mrFEopSQiqAgBEBuJZwCw7BImA6R7/9krW9+x6cMTFzbcEAD+4IPiFQqc84fnbU3fOYgsEpABUQZYzJRSsGGLEmyK0Htm/+EwZ07dE6dYUXv1yDgPylBFh7jOBU9DzN/Po5lXemx4m7sGFojFlGCNQfz0gNbJ4ijaN1GcPRV1I8xdOII9rXboLXtCxTkpk9Ogz1iDGsthq5ZQaO1dsdaAn6aNVFvIVH8rYcgAAAA=';
const EMPTY = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/* Hero photo: round, with a light that runs around its edge and pale dashed circles
   outside it (styles: .heroPhoto) */
export default function MedicalHero() {
  const { props } = getImageProps({
    src: '/images/banner.webp',
    alt: '',
    width: 410,
    height: 410,
    sizes: '(max-width: 1280px) 34vw, (max-width: 1499px) 410px, 485px',
    loading: 'eager',
    fetchPriority: 'high',
    decoding: 'sync',
  });

  return (
    <div className="heroPhoto" aria-hidden="true">
      <svg className="heroPhotoLines" viewBox="0 0 580 580" fill="none">
        {[232, 251, 270, 289].map((r) => (
          <circle key={r} className="heroPhotoLine" cx="290" cy="290" r={r} />
        ))}
      </svg>
      <span className="heroPhotoLight heroPhotoLightGlow" />
      <span className="heroPhotoLight" />
      <div className="heroPhotoFrame" style={{ backgroundImage: `url(${PREVIEW})` }}>
        <picture>
          {/* Phones, where the photo is hidden, do not load it */}
          <source media="(max-width: 900px)" srcSet={EMPTY} />
          <img {...props} alt="" />
        </picture>
      </div>
    </div>
  );
}
