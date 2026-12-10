'use client';

import {useRef, useState} from 'react';
import Image from 'next/image';
import {withBase} from 'config/site';
import {track} from 'components/Analytics/track';
import {certificates} from './utils';

const Certificates = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<(typeof certificates)[number] | null>(null);

  const open = (certificate: (typeof certificates)[number]) => {
    setCurrent(certificate);
    dialog.current?.showModal();
    track('open_certificates', {certificate: String(certificate.id)});
  };

  return (
    <>
      <div className="frames">
        {certificates.map((certificate) => {
          const {id, width, height, alt} = certificate;
          return (
            <button
              type="button"
              key={id}
              className="frame"
              aria-label={`Збільшити: ${alt}`}
              onClick={() => open(certificate)}
            >
              <span>
                <Image
                  src={withBase(`/images/certificate_${id}_thumb.webp`)}
                  alt={alt}
                  width={width}
                  height={height}
                  loading="lazy"
                />
              </span>
            </button>
          );
        })}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} onClose={() => setCurrent(null)}>
        <button type="button" className="dialog__close" aria-label="Закрити">
          ×
        </button>
        {current !== null && (
          <figure>
            <img src={withBase(`/images/certificate_${current.id}.webp`)} alt={current.alt} />
            <figcaption>{current.alt}</figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
};

export default Certificates;
