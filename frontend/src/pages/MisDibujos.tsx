import { drawings } from '../data/drawings';
import './MisDibujos.css';

const MisDibujos = () => {
  return (
    <div className="mis-dibujos">
      <header className="page-header">
        <h1 className="page-title">Dibujos</h1>
        <p className="page-description">
          Galería de retratos de mascotas con amor y dedicación
        </p>
      </header>

      <div className="gallery">
        {drawings.map((drawing) => (
          <div key={drawing.postUrl} className="gallery-card">
            <a
              href={drawing.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-image-wrapper"
            >
              <img src={drawing.image} alt={drawing.alt} className="card-image" loading="lazy" />
              <div className="card-overlay" aria-hidden="true">
                <span className="overlay-text">Ver publicación</span>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MisDibujos;
