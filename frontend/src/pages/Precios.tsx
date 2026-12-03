import { useState } from 'react';
import './Precios.css';

const Precios = () => {
  const [selectedSize, setSelectedSize] = useState('15x21');
  const [selectedStyle, setSelectedStyle] = useState('Blanco y negro');
  const [withFrame, setWithFrame] = useState(false);
  const [hasAdditionalPet, setHasAdditionalPet] = useState(false);
  const [hasPetNameDesign, setHasPetNameDesign] = useState(false);

  const sizes = ['15x21', '20x30', '30x40'];
  const sizeLabels: Record<string, string> = {
    '15x21': 'Pequeño 15 x 21',
    '20x30': 'Mediano 20 x 30',
    '30x40': 'Grande 30 x 40',
  };
  const styles = ['Blanco y negro', 'Color'];

  const handleOrderCTA = () => {
    const selectedExtras: string[] = [];

    if (hasAdditionalPet) {
      selectedExtras.push('mascota adicional (+30%)');
    }

    if (hasPetNameDesign) {
      selectedExtras.push('diseño y nombre (+10%)');
    }

    const extrasText = selectedExtras.length > 0 ? `, extras: ${selectedExtras.join(', ')}` : ', sin extras';

    const message = encodeURIComponent(
      `Hola Sabri, quisiera cotizar este retrato: ${sizeLabels[selectedSize]}, ${selectedStyle}${
        withFrame ? ', con cuadro' : ', sin cuadro'
      }${extrasText}.`
    );
    window.open(`https://wa.me/5492966563805?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="precios">
      <header className="page-header">
        <h1 className="page-title">Retratos de animales a lápiz</h1>
      </header>

      <section className="pricing-simulator-container" aria-label="Consulta de precios">
        <p className="simulator-kicker">Cotización</p>
        <h2 className="simulator-title">Consultá el precio de tu retrato</h2>
        <p className="simulator-subtitle">
          Elegí el tamaño, el estilo y los extras. Te paso el precio por WhatsApp.
        </p>

        <div className="simulator-field">
          <h3 className="simulator-field-title">1. Tamaño</h3>
          <div className="simulator-size-grid">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`simulator-option-btn ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
              >
                {sizeLabels[size]}
              </button>
            ))}
          </div>
          <p className="simulator-size-note">Si querés otro tamaño en específico, escribime y lo cotizamos.</p>
        </div>

        <div className="simulator-field">
          <h3 className="simulator-field-title">2. Estilo</h3>
          <div className="simulator-style-grid">
            {styles.map((style) => (
              <button
                key={style}
                type="button"
                className={`simulator-option-btn ${selectedStyle === style ? 'selected' : ''}`}
                onClick={() => setSelectedStyle(style)}
                aria-pressed={selectedStyle === style}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="simulator-frame-row">
          <div>
            <p className="simulator-frame-title">3. Con cuadro</p>
            <p className="simulator-frame-subtitle">Activalo si querés recibirlo listo para colgar.</p>
          </div>
          <label className="frame-switch" htmlFor="frame-toggle">
            <input
              id="frame-toggle"
              aria-label="Con cuadro"
              type="checkbox"
              checked={withFrame}
              onChange={(event) => setWithFrame(event.target.checked)}
            />
            <span className="frame-switch-slider" />
          </label>
        </div>

        <div className="simulator-field">
          <h3 className="simulator-field-title">4. Extras</h3>
          <div className="simulator-extras-grid">
            <button
              type="button"
              className={`simulator-extra-btn ${hasAdditionalPet ? 'selected' : ''}`}
              onClick={() => setHasAdditionalPet((prev) => !prev)}
              aria-pressed={hasAdditionalPet}
            >
              <span className="simulator-extra-title">Mascota adicional</span>
              <span className="simulator-extra-description">+30% sobre el precio sin cuadro del estilo elegido.</span>
            </button>
            <button
              type="button"
              className={`simulator-extra-btn ${hasPetNameDesign ? 'selected' : ''}`}
              onClick={() => setHasPetNameDesign((prev) => !prev)}
              aria-pressed={hasPetNameDesign}
            >
              <span className="simulator-extra-title">Diseño y nombre de la mascota</span>
              <span className="simulator-extra-description">+10% sobre el precio sin cuadro del tamaño elegido.</span>
            </button>
          </div>
        </div>

        <button type="button" className="simulator-cta" onClick={handleOrderCTA}>
          Consultar precio por WhatsApp
        </button>
      </section>

      <div className="additional-info">
        <div className="info-card">
          <div className="info-icon">✏️</div>
          <h3 className="info-title">INFORMACIÓN ADMINISTRATIVA</h3>
          <p className="info-text">
            En el caso de querer algún tamaño en específico, no dudes en consultarme!<br />
            <strong>Extras disponibles:</strong><br />
            Mascota adicional en el mismo retrato: +30% del estilo elegido (sin cuadro).<br />
            Diseño y agregado del nombre de la mascota: +10% del tamaño/estilo elegido (sin cuadro).
          </p>
        </div>
        
        <div className="info-card">
          <div className="info-icon">💳</div>
          <h3 className="info-title">FORMAS DE PAGO</h3>
          <p className="info-text">
            Efectivo o transferencia. Seña del 50% - saldo al terminar el pedido.
          </p>
        </div>

        <div className="info-card">
          <div className="info-icon">📦</div>
          <h3 className="info-title">ENVÍOS</h3>
          <p className="info-text">
            Retiros sin costo, Nueva Córdoba.<br />
            Envíos a todo el país, pago a cargo del cliente / monto adicional por embalaje y gestión del envío.
          </p>
        </div>

        <div className="info-card contact-info">
          <div className="info-icon">👤</div>
          <h3 className="contact-name">Sabrina Ochoa Rodriguez</h3>
          <p className="contact-detail">
            <a href="https://www.instagram.com/sabdibus_/" target="_blank" rel="noopener noreferrer">
              @sabdibus
            </a>
          </p>
          <p className="contact-detail">
            <a href="mailto:sabri.ochoa18@gmail.com">sabri.ochoa18@gmail.com</a>
          </p>
          <p className="contact-detail">Córdoba, Argentina</p>
        </div>
      </div>
    </div>
  );
};

export default Precios;
