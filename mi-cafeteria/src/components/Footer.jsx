import React from 'react';
import '../css/footer.css';

const Footer = () => {
  return (
    <footer className="footer-custom mt-5 py-4">
      <div className="container text-center text-md-start">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">MB Cafetería</h5>
            <p className="footer-text">
              Café artesanal con pasión. Hecho con amor desde 2020.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="footer-subtitle">Contacto</h6>
            <p className="footer-text">📍 Calle Aroma 123, Buenos Aires</p>
            <p className="footer-text">📞 +54 11 2345 6789</p>
            <p className="footer-text">✉️ hola@mbcafeteria.com</p>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="footer-subtitle">Redes Sociales</h6>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="footer-link d-flex align-items-center gap-2" title='Instagram'>
                <i
                  className="fa-brands fa-square-instagram"
                  style={{ color: '#E1306C', fontSize: '1.8rem' }}
                  aria-hidden="true"
                ></i>
                
              </a>
              <a href="#" className="footer-link d-flex align-items-center gap-2" title='Facebook'>
                <i
                  className="fa-brands fa-square-facebook"
                  style={{ color: '#1877F2', fontSize: '1.8rem' }}
                  aria-hidden="true"
                ></i>
                
              </a>
              <a href="#" className="footer-link d-flex align-items-center gap-2" title='X'>
                <i
                  className="fa-brands fa-x-twitter"
                  style={{ color: '#000000', fontSize: '1.8rem' }}
                  aria-hidden="true"
                ></i>
                
              </a>
            </div>
          </div>
        </div>

        <div className="text-center pt-3 border-top mt-4 footer-small">
          © {new Date().getFullYear()} MB Cafetería. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
