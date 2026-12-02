import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import WhatsAppLink from './WhatsAppLink';
import JewelleryImage from './JewelleryImage';

export default function Hero() {
  const { tr } = useLanguage();
  const slides = [
    {
      image: '/images/earrings.webp',
      title: tr('Sepasang subang yang selesa dipakai.', 'A pair of earrings made for all-day comfort.'),
      alt: tr('Sepasang subang emas', 'A pair of gold earrings'),
    },
    {
      image: '/images/bracelets.webp',
      title: tr('Gelang yang muat di pergelangan.', 'Bracelets tailored to sit gracefully on your wrist.'),
      alt: tr('Gelang emas', 'Gold bracelet'),
    },
    {
      image: '/images/necklaces.webp',
      title: tr('Rantai untuk dipakai sendiri atau untuk hadiah.', 'Necklaces to wear every day or treasure as a gift.'),
      alt: tr('Rantai emas', 'Gold necklace'),
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused || hovered || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reduced, slides.length]);
  return (
    <section
      id="home"
      className="hero container"
      aria-label={tr('Inspirasi Hasanah Gold', 'Hasanah Gold Inspiration')}
      aria-roledescription={tr('karusel', 'carousel')}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="hero-images">
        {slides.map((slide, index) => (
          <div className={`hero-photo${active === index ? ' is-active' : ''}`} key={slide.image} aria-hidden={active !== index}>
            <JewelleryImage src={slide.image} alt={slide.alt} priority={index === 0} />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow">Hasanah Gold · Kuala Terengganu</p>
        <h1 key={active}>{slides[active].title}</h1>
        <div className="hero-actions">
          <WhatsAppLink className="button button-light">{tr('Tanya harga di WhatsApp', 'Enquire on WhatsApp')}</WhatsAppLink>
        </div>
      </div>
      <div className="hero-pagination" aria-label={tr('Pilih paparan', 'Select slide')}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={tr(`Paparan ${index + 1}: ${slide.title}`, `Slide ${index + 1}: ${slide.title}`)}
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
            }}
          >
            <span />
          </button>
        ))}
      </div>
    </section>
  );
}
