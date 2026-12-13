import { useRef } from 'react';

export default function ClubPhoto({ file, caption, poster = false }) {
  const viewer = useRef(null);
  const src = `${import.meta.env.BASE_URL}club/${file}.webp`;
  return (
    <figure className={poster ? 'club-photo poster' : 'club-photo'}>
      <button type="button" className="photo-trigger" aria-haspopup="dialog" aria-label={`Open full image: ${caption}`} onClick={() => viewer.current.showModal()}>
        <img src={src} alt={caption} loading="lazy" decoding="async" />
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={viewer} className="photo-viewer" aria-label={caption}
        onClick={event => { if (event.target === event.currentTarget) viewer.current.close(); }}>
        <div className="photo-panel">
          <button type="button" className="photo-close" onClick={() => viewer.current.close()}>Close</button>
          <img src={src} alt={caption} loading="lazy" />
          <span>{caption}</span>
        </div>
      </dialog>
    </figure>
  );
}
