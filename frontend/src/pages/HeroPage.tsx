import { Link } from 'react-router-dom';
import { drawings } from '../data/drawings';
import './HeroPage.css';

const galleryPreview = drawings.slice(0, 3);

const HeroPage = () => {
  const featuredImage = '/retratoDestacado.jpg';

  return (
    <div className="hero-page">
      <section className="hero-main">
        <div className="hero-copy">
          <p className="hero-kicker">Retratos artesanales para quienes aman a sus mascotas</p>
          <h1 className="hero-title">Sab Dibus</h1>
          <p className="hero-tagline">
            Retratos de tu mascota a lápiz, con amor y dedicación.
          </p>
          <Link to="/precios" className="hero-cta">
            Encargar mi retrato
          </Link>
        </div>

        <div className="hero-image-wrap" aria-hidden="true">
          <img src={featuredImage} alt="Retrato destacado de mascota" className="hero-image" />
        </div>
      </section>

      <section className="hero-stats" aria-label="Datos de experiencia">
        <article className="hero-stat-card">
          <p className="hero-stat-value">+50</p>
          <p className="hero-stat-label">Dibujos Creados</p>
        </article>
        <article className="hero-stat-card">
          <p className="hero-stat-value">5</p>
          <p className="hero-stat-label">Años de experiencia</p>
        </article>
        <article className="hero-stat-card">
          <p className="hero-stat-value">+10</p>
          <p className="hero-stat-label">Provincias Alcanzadas</p>
        </article>
      </section>

      {galleryPreview.length > 0 && (
        <section className="hero-gallery-preview" aria-label="Galería destacada">
          <div className="hero-gallery-header">
            <h2 className="hero-gallery-title">Retratos de la galería</h2>
            <Link to="/dibujos" className="hero-gallery-link">
              Ver todos los retratos &rarr;
            </Link>
          </div>

          <div className="hero-gallery-grid">
            {galleryPreview.map((drawing) => (
              <article key={drawing.postUrl} className="hero-gallery-card">
                <img src={drawing.image} alt={drawing.alt} className="hero-gallery-image" loading="lazy" />
              </article>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default HeroPage;
