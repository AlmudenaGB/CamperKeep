import './App.css';
import { Wrench, Coins, FileText, Caravan } from 'lucide-react';

function App() {
  return (
    <>
      <header className="header">
        <div className="logo">
          <span>Camper</span>
          <span>Keep</span>
        </div>
        <nav className="nav-principal" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#funcionalidades">Funcionalidades</a>
          <a href="#sobre-app">Sobre la app</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <div className="header-acciones">
          <button type="button" className="btn-login">
            Iniciar sesión
          </button>
          <button type="button" className="btn-registro">
            Registrarse
          </button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-contenido">
            <h1>
              Tu camper,
              <span>todo bajo control.</span>
            </h1>

            <p>
              Organiza los mantenimientos, gastos y documentación
              de tu vehículo.
            </p>

            <p className="hero-eslogan">
              Más tiempo para disfrutar del camino.
            </p>
          </div>

          {/* Barra inferior de funcionalidades */}
          <div className="hero-funcionalidades">
            <div>
              <Wrench size={28} aria-hidden="true" />
              <span>Mantenimientos</span>
            </div>

            <div>
              <Coins size={28} aria-hidden="true" />
              <span>Gastos</span>
            </div>

            <div>
              <FileText size={28} aria-hidden="true" />
              <span>Documentación</span>
            </div>

            <div>
              <Caravan size={28} aria-hidden="true" />
              <span>Mis vehículos</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
