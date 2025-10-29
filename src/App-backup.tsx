import { useState, useEffect } from 'react';
import Header from './components/Header'; // Asume que Header espera las props actuales
import Button from './components/Button';
import Products from './components/Products'; // Asume que Products NO espera onAddToCart
import Services from './components/Services'; // Importa Services si lo vas a usar
import Login from './components/Login'; // Importa Login si lo vas a usar
// Importa los dashboards si los vas a usar
// import UserDashboard from './components/UserDashboard';
// import AdminDashboard from './components/AdminDashboard';
import './styles/App.less';

// NOTA: Este componente ahora usa Header, Products, Services, Login
// que esperan props relacionadas con el estado de login y carrito.
// Se pasarán valores por defecto (ej. isLoggedIn=false) ya que este
// componente no maneja ese estado.

function AppBackup() { // Cambiado el nombre de la función para evitar colisión con App
  const [currentTheme, setCurrentTheme] = useState('green'); // Mantenemos el tema por ahora
  const [currentPage, setCurrentPage] = useState('home');

  // Aplicar tema (sin cambios)
  useEffect(() => {
    document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    document.body.classList.add(`theme-${currentTheme}`);
    return () => {
      document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    };
  }, [currentTheme]);

  // Funciones handle (sin cambios, pero handleThemeChange ya no se usa en Header)
  const handleThemeChange = (theme: string) => setCurrentTheme(theme);
  const handleQuoteRequest = () => alert('Solicitud enviada...');
  const handleNavigation = (page: string) => setCurrentPage(page);

  // Simulación de onLogin para el componente Login
  const handleSimulatedLogin = () => {
    alert("Simulación de Login exitosa (en App-backup)");
    // Aquí normalmente actualizarías isLoggedIn y user, pero no existen en este componente
    setCurrentPage('dashboard'); // Simula redirección
  };


  // Renderizado de páginas (Añadido Login, Services)
  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        // Products ahora espera onAddToCart, pasamos undefined o una función vacía
        return <Products onAddToCart={undefined} />;
      case 'services':
         // Services ahora espera onAddToCart, pasamos undefined o una función vacía
        return <Services onAddToCart={undefined} />;
      case 'login':
        // Login espera onLogin
        return <Login onLogin={handleSimulatedLogin} />;
      case 'about':
        return ( <div className="app__page app__about"><div className="container"><h1>Sobre Nosotros</h1><p>Contenido...</p></div></div> );
      case 'contact':
        return ( <div className="app__page app__contact"><div className="container"><h1>Contacto</h1><p>Contenido...</p></div></div> );
      // Añade placeholders para dashboards si los necesitas aquí
      case 'dashboard':
         return ( <div className="app__page"><div className="container"><h1>User Dashboard (Placeholder)</h1></div></div> );
      case 'admin-dashboard':
         return ( <div className="app__page"><div className="container"><h1>Admin Dashboard (Placeholder)</h1></div></div> );
      default:
        return renderHomePage();
    }
  };

  // Renderizado de HomePage (sin cambios lógicos)
  const renderHomePage = () => (
     <>
        {/* ... JSX original de HomePage ... */}
        {/* Nota: Los botones "Añadir al Carrito" aquí no funcionarán */}
        {/* porque no hay lógica de carrito en este componente */}
        <section className="app__hero">{/*...*/}</section>
        <section className="app__why-choose">{/*...*/}</section>
        <section id="products" className="app__products">{/*...*/}</section>
        <section id="services" className="app__services">{/*...*/}</section>
        {/* Mantenemos la sección de tema aquí, aunque ya no se pase a Header */}
        <section className="app__theme-demo">
            <div className="container">
                <h2 className="app__section-title">Configuración del Sistema (Local)</h2>
                <div className="app__theme-card">
                    <h3>Temas Disponibles</h3>
                    <p>Personaliza los colores localmente.</p>
                    <div className="app__theme-swatches">
                        {['green', 'blue', 'red', 'purple', 'orange'].map(theme => (
                            <button
                                key={theme}
                                className={`app__theme-swatch app__theme-swatch--${theme} ${currentTheme === theme ? 'active' : ''}`}
                                onClick={() => handleThemeChange(theme)}
                                title={`Cambiar a tema ${theme}`}
                            />
                        ))}
                    </div>
                    <p className="app__current-theme">Tema actual: <strong>{currentTheme}</strong></p>
                </div>
            </div>
        </section>
     </>
  );

  // Renderizado principal
  return (
    <div className="app">
      {/* *** CORRECCIÓN EN LAS PROPS DE HEADER *** */}
      <Header
        siteName="FloresCore"
        // Ya no pasamos currentTheme ni onThemeChange
        // Pasamos props que Header SÍ espera, con valores por defecto/nulos
        isLoggedIn={false} // Siempre false en esta versión backup
        user={null}        // Siempre null
        onLogout={() => alert("Logout no implementado en App-backup")} // Placeholder
        cartItemCount={0}  // Siempre 0
        // Mantenemos las props que sí coinciden
        onQuoteRequest={handleQuoteRequest}
        phoneNumber="+51 999 888 777"
        onNavigation={handleNavigation}
        currentPage={currentPage}
      />

      <main className="app__main">
        {renderPage()}
      </main>
    </div>
  );
}

// Cambia el nombre de la exportación si es necesario para evitar conflictos
export default AppBackup;
