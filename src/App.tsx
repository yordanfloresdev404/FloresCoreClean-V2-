import { useState, useEffect } from 'react';
import Header from './components/Header';
import Button from './components/Button';
import Products from './components/Products';
import Services from './components/Services/Services';
import Login from './components/Login';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
// Importaciones de tipos verificadas
import type {
    AuthResponse,
    // Product as ApiProduct, // Renombramos para claridad si es necesario
    // Service as ApiService  // Renombramos para claridad si es necesario
} from './types/apiTypes';

// Define CartItem type locally (adjust fields as needed)
type CartItem = {
    id: string;
    type: 'product' | 'service';
    name: string;
    price: number;
    image?: string;
    imageUrl?: string;
    quantity: number;
    selectedVariant?: string;
    addedAt: string;
};
// No se usa authenticateUser de mockData
import './styles/App.less';

// Interfaces locales para datos destacados (sin cambios)
interface FeaturedProduct { id: string; name: string; category: string; price: number; originalPrice?: number; description: string; image: string; badge?: string; rating?: number; reviews?: number; inStock: boolean; features: string[]; }
interface FeaturedService { id: string; name: string; category: string; startingPrice: number; estimatedDuration: string; description: string; image: string; rating?: number; reviews?: number; features: string[]; }

// Datos destacados (sin cambios)
const featuredProducts: FeaturedProduct[] = [
  { id: 'prot-001', name: 'ScotchGard Pro Shield', category: 'PROTECTORES', price: 89.90, originalPrice: 120.00, description: 'Protector antimanchas profesional...', image: '🛡️', badge: '¡OFERTA!', rating: 5.0, reviews: 127, inStock: true, features: ['Protección antimanchas', 'Fórmula profesional', 'Para tela y cuero', 'Larga duración'] },
  { id: 'clean-001', name: 'UltraClean Enzyme', category: 'LIMPIADORES', price: 75.00, description: 'Limpiador enzimático que elimina...', image: '🧴', badge: 'MÁS VENDIDO', rating: 5.0, reviews: 203, inStock: true, features: ['Fórmula enzimática avanzada', 'Elimina olores persistentes', 'Base 100% natural', 'Acción profunda'] },
  { id: 'kit-001', name: 'Kit Hogar Completo', category: 'KITS', price: 199.90, originalPrice: 280.00, description: 'Todo lo necesario para el cuidado...', image: '📦', badge: 'NUEVO', rating: 5.0, reviews: 89, inStock: true, features: ['3 productos esenciales', 'Ahorro del 25%', 'Guía de uso incluida', 'Kit completo'] }
];
const featuredServices: FeaturedService[] = [
  { id: 'serv-001', name: 'Limpieza de Sofás', category: 'MUEBLES', startingPrice: 120, estimatedDuration: '2-3 horas', description: 'Lavado profundo de sofás...', image: '🧽', rating: 4.9, reviews: 234, features: ['Servicio integral', 'Múltiples superficies', 'Descuento por paquete', 'Garantía incluida'] },
  { id: 'serv-002', name: 'Lavado de Alfombras', category: 'ALFOMBRAS', startingPrice: 80, estimatedDuration: '1-2 horas', description: 'Limpieza profunda con eliminación...', image: '🏠', rating: 4.8, reviews: 189, features: ['Eliminación de ácaros', 'Tratamiento de manchas', 'Secado rápido', 'Productos ecológicos'] },
  { id: 'serv-003', name: 'Tratamiento de Cuero', category: 'CUERO', startingPrice: 150, estimatedDuration: '2-4 horas', description: 'Cuidado especializado para muebles...', image: '🪑', rating: 4.9, reviews: 156, features: ['Nutrición especializada', 'Protección UV', 'Restauración de color', 'Acabado profesional'] }
];

function App() {
  // Estados (sin cambios)
  const [currentTheme, setCurrentTheme] = useState('green');
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  // Define el tipo User localmente si no está exportado desde apiTypes
  interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'admin' | 'client';
    // Agrega otras propiedades según sea necesario
  }
  const [dashboardTab, setDashboardTab] = useState<'overview' | 'orders' | 'cart' | 'profile' | 'settings'>('overview');
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Efecto para verificar token al cargar (sin cambios)
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userDataJson = localStorage.getItem('userData');
    if (token && userDataJson) {
      try {
        const userData: User = JSON.parse(userDataJson);
        setAuthToken(token);
        setUser(userData);
        setIsLoggedIn(true);
      } catch (error) {
        console.error("Error parsing user data from localStorage", error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    }
  }, []);

  // Función renderStars (Completa)
  const renderStars = (rating?: number) => {
    if (typeof rating !== 'number') return null;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];
    for (let i = 0; i < fullStars; i++) stars.push(<span key={`full-${i}`} className="star full">★</span>);
    if (hasHalfStar) stars.push(<span key="half" className="star half">★</span>);
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    return stars;
  };

  // useEffect para el tema (Completo)
  useEffect(() => {
    document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    document.body.classList.add(`theme-${currentTheme}`);
    return () => { document.body.className = document.body.className.replace(/theme-\w+/g, '').trim(); };
  }, [currentTheme]);

  // Otras funciones handle (Completas)
  const handleThemeChange = (theme: string) => setCurrentTheme(theme);
  const handleQuoteRequest = () => alert('¡Solicitud de cotización enviada! Nos contactaremos contigo pronto.');
  const handleNavigation = (page: string, tab?: string) => {
    if ((page === 'dashboard' || page === 'admin-dashboard') && !isLoggedIn) {
      setCurrentPage('login'); return;
    }
    setCurrentPage(page);
    if (page === 'dashboard' && tab) {
      // Aseguramos que tab sea uno de los valores permitidos
      const validTabs: typeof dashboardTab[] = ['overview', 'orders', 'cart', 'profile', 'settings'];
      if (validTabs.includes(tab as any)) {
         setDashboardTab(tab as typeof dashboardTab);
      } else {
         setDashboardTab('overview'); // Default si el tab no es válido
      }
    }
  };

  // handleLogin (Completo)
  const handleLogin = (authData: AuthResponse) => {
    // Ajusta el nombre de la propiedad según la definición real de AuthResponse
    // Por ejemplo, si la propiedad se llama 'usuario' en vez de 'user':
    const userData = (authData as any).user || (authData as any).usuario;
    if (authData && userData && authData.token) {
      setUser(userData);
      setIsLoggedIn(true);
      setAuthToken(authData.token);
      localStorage.setItem('authToken', authData.token);
      localStorage.setItem('userData', JSON.stringify(userData));
      setCurrentPage(userData.role === 'admin' ? 'admin-dashboard' : 'dashboard');
      setDashboardTab('overview');
      alert(`¡Bienvenido ${userData.firstName}!`);
    } else {
      console.error("Respuesta de login inválida:", authData);
      alert('Error inesperado durante el inicio de sesión.');
    }
  };

  // handleLogout (Completo)
  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setAuthToken(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setCurrentPage('home');
    setCartItems([]);
    alert('Has cerrado sesión correctamente');
  };

  // --- Funciones del Carrito (Completas y Corregidas) ---
  const addToCart = (item: Omit<CartItem, 'quantity' | 'addedAt'>) => {
     setCartItems(prev => {
        const existingItem = prev.find(cartItem =>
            cartItem.id === item.id && cartItem.type === item.type && cartItem.selectedVariant === item.selectedVariant
        );
        if (existingItem) {
            return prev.map(cartItem =>
                cartItem === existingItem
                    ? { ...cartItem, quantity: cartItem.quantity + 1 }
                    : cartItem
            );
        } else {
            // Define el nuevo item con el tipo CartItem completo
            const newCartItem: CartItem = {
                id: item.id,
                type: item.type,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl, // Usa imageUrl si existe en item
                quantity: 1,
                selectedVariant: item.selectedVariant,
                addedAt: new Date().toISOString() // Añade la fecha
            };
            return [...prev, newCartItem];
        }
    });
  };
  const removeFromCart = (itemId: string, type: 'product' | 'service', selectedVariant?: string) => {
      setCartItems(prev => prev.filter(item =>
        !(item.id === itemId && item.type === type && item.selectedVariant === selectedVariant)
      ));
  };
  const updateCartQuantity = (itemId: string, type: 'product' | 'service', quantity: number, selectedVariant?: string) => {
      if (quantity <= 0) {
        removeFromCart(itemId, type, selectedVariant); return;
      }
      setCartItems(prev => prev.map(item =>
        item.id === itemId && item.type === type && item.selectedVariant === selectedVariant
          ? { ...item, quantity }
          : item
      ));
  };
  const clearCart = () => setCartItems([]);
  const getCartTotal = () => cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const getCartItemCount = () => cartItems.reduce((count, item) => count + item.quantity, 0);


  // --- renderPage (Completo con verificaciones de 'user') ---
  const renderPage = () => {
    if (!isLoggedIn && (currentPage === 'dashboard' || currentPage === 'admin-dashboard')) {
       return <Login onLogin={handleLogin} />;
    }
    if (isLoggedIn && user?.role === 'client' && currentPage === 'admin-dashboard') {
        // Redirige usuario normal a su dashboard
        return user ? <UserDashboard user={user} onLogout={handleLogout} onNavigation={handleNavigation} currentTheme={currentTheme} onThemeChange={handleThemeChange} cartItems={cartItems} onRemoveFromCart={removeFromCart} onUpdateCartQuantity={updateCartQuantity} onClearCart={clearCart} cartTotal={getCartTotal()} cartItemCount={getCartItemCount()} initialTab={'overview'} /> : <Login onLogin={handleLogin} />;
    }
    if (isLoggedIn && currentPage === 'login') {
        // Redirige si está logueado y va a login
        if (!user) return <Login onLogin={handleLogin} />; // Fallback por si acaso
        return user.role === 'admin'
            ? <AdminDashboard user={{ name: `${user.firstName} ${user.lastName}`, email: user.email, id: user.id }} onLogout={handleLogout} onNavigation={handleNavigation} currentTheme={currentTheme} onThemeChange={handleThemeChange} />
            : <UserDashboard user={user} onLogout={handleLogout} onNavigation={handleNavigation} currentTheme={currentTheme} onThemeChange={handleThemeChange} cartItems={cartItems} onRemoveFromCart={removeFromCart} onUpdateCartQuantity={updateCartQuantity} onClearCart={clearCart} cartTotal={getCartTotal()} cartItemCount={getCartItemCount()} initialTab={dashboardTab} />;
    }

    switch (currentPage) {
      case 'products': return <Products onAddToCart={addToCart} />;
      case 'login': return <Login onLogin={handleLogin} />;
      case 'dashboard':
        return user ? <UserDashboard user={user} onLogout={handleLogout} onNavigation={handleNavigation} currentTheme={currentTheme} onThemeChange={handleThemeChange} cartItems={cartItems} onRemoveFromCart={removeFromCart} onUpdateCartQuantity={updateCartQuantity} onClearCart={clearCart} cartTotal={getCartTotal()} cartItemCount={getCartItemCount()} initialTab={dashboardTab} /> : <Login onLogin={handleLogin} />;
      case 'admin-dashboard':
        return user && user.role === 'admin' ? <AdminDashboard user={{ name: `${user.firstName} ${user.lastName}`, email: user.email, id: user.id }} onLogout={handleLogout} onNavigation={handleNavigation} currentTheme={currentTheme} onThemeChange={handleThemeChange} /> : <Login onLogin={handleLogin} />;
      case 'services': return <Services onAddToCart={addToCart} />;
      // JSX Completo para About y Contact (Ejemplos básicos)
      case 'about':
        return (
          <div className="app__page app__about">
             <div className="container"><h1>Sobre Nosotros</h1><p>Contenido de la página "Sobre Nosotros" irá aquí.</p></div>
          </div>
        );
      case 'contact':
        return (
          <div className="app__page app__contact">
             <div className="container"><h1>Contacto</h1><p>Contenido de la página "Contacto" irá aquí.</p></div>
          </div>
        );
      default: return renderHomePage();
    }
  };

  // --- renderHomePage (Completo con JSX y llamadas correctas a addToCart) ---
  const renderHomePage = () => (
     <>
        {/* Hero Section */}
        <section className="app__hero">
            <div className="app__hero-content">
              <h1 className="app__hero-title">LIMPIEZA QUE <span className="app__hero-highlight">TRANSFORMA</span> TU ESPACIO</h1>
              <p className="app__hero-subtitle">Lavado, desmanchado y desinfectado de muebles y tapices</p>
              <p className="app__hero-location">Visita a domicilio GRATIS en Lima, Perú</p>
              <div className="app__hero-stats">
                  <div className="app__stat-card"><div className="app__stat-number">50+</div><div className="app__stat-label">Clientes Satisfechos</div></div>
                  <div className="app__stat-card"><div className="app__stat-number">5+</div><div className="app__stat-label">Años en el Rubro</div></div>
              </div>
            </div>
        </section>
        {/* Why Choose Us Section */}
        <section className="app__why-choose">
            <div className="container">
              <h2 className="app__section-title">¿Por Qué Elegirnos?</h2>
              <div className="app__features-grid">
                  <div className="app__feature-card"><div className="app__feature-icon">🏆</div><h3 className="app__feature-title">Resultados de Calidad</h3><p className="app__feature-description">Más de 5 años garantizan resultados profesionales.</p></div>
                  <div className="app__feature-card"><div className="app__feature-icon">❤️</div><h3 className="app__feature-title">Atención Personalizada</h3><p className="app__feature-description">Adaptamos nuestros servicios a tus necesidades.</p></div>
                  <div className="app__feature-card"><div className="app__feature-icon">🏠</div><h3 className="app__feature-title">Comodidad en Casa</h3><p className="app__feature-description">Servicio a domicilio sin salir de casa.</p></div>
              </div>
            </div>
        </section>
        {/* Products Section - Preview */}
        <section id="products" className="app__products">
             <div className="container">
                <h2 className="app__section-title">Productos Destacados</h2>
                <p className="app__section-subtitle">Los más vendidos y productos en oferta especial</p>
                <div className="app__products-preview">
                  <div className="app__preview-grid">
                    {featuredProducts.map(product => (
                      <div key={product.id} className="app__product-card">
                         {product.badge && <div className={`app__product-badge app__product-badge--${product.badge.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>{product.badge}</div>}
                         <div className="app__product-card-header"><div className="app__product-image">{product.image}</div><div className="app__product-card-info"><h4 className="app__product-title">{product.name}</h4><div className="app__product-category-badge">{product.category}</div></div></div>
                         <div className="app__product-pricing"><div className="app__product-price-section"><div className="app__product-price-main">{product.originalPrice && <span className="app__product-price-original">S/ {product.originalPrice.toFixed(2)}</span>}<span className="app__product-price-current">S/ {product.price.toFixed(2)}</span></div><div className="app__product-stock"><span className="app__product-stock-icon">📦</span><span className="app__product-stock-text">{product.inStock ? 'En stock' : 'Agotado'}</span></div></div>{product.originalPrice && product.originalPrice > product.price && <div className="app__product-savings">Ahorras S/ {(product.originalPrice - product.price).toFixed(2)}</div>}</div>
                         <div className="app__product-description"><p>{product.description}</p></div>
                         <div className="app__product-features"><ul className="app__product-features-list">{product.features.slice(0, 3).map((f, i) => <li key={i} className="app__product-feature"><span className="app__product-feature-icon">✓</span>{f}</li>)}{product.features.length > 3 && <li className="app__product-feature app__product-feature--more">+{product.features.length - 3} más</li>}</ul></div>
                         <div className="app__product-rating"><div className="app__product-stars">{renderStars(product.rating)}</div>{typeof product.reviews === 'number' && <span className="app__product-rating-text">{product.rating?.toFixed(1)} ({product.reviews} reseñas)</span>}</div>
                         <div className="app__product-actions">
                             {/* CORREGIDO: Llamada a addToCart con objeto correcto */}
                            <Button variant="primary" className="app__product-add-btn" onClick={() => addToCart({ id: product.id, type: 'product', name: product.name, price: product.price, image: product.image, imageUrl: undefined, selectedVariant: undefined })} disabled={!product.inStock}>{product.inStock ? 'Añadir al Carrito' : 'Agotado'}</Button>
                            <Button variant="outline" size="small" className="app__product-info-btn">Más Info</Button>
                         </div>
                      </div>
                    ))}
                    <div className="app__product-card app__product-card--more" onClick={() => handleNavigation('products')} style={{cursor:'pointer'}}>
                        <div className="app__more-products"><div className="app__more-icon">🛍️</div><div className="app__more-text">+15 Productos</div><p className="app__more-subtitle">Descubre todo nuestro catálogo</p><Button variant="primary">Ver Catálogo</Button></div>
                    </div>
                  </div>
                </div>
             </div>
        </section>
        {/* Services Section - Preview */}
        <section id="services" className="app__services">
            <div className="container">
               <h2 className="app__section-title">Nuestros Servicios</h2>
               <p className="app__section-subtitle">Servicios profesionales de limpieza con precios competitivos</p>
               <div className="app__services-grid">
                 {featuredServices.map(service => (
                   <div key={service.id} className="app__service-card">
                      <div className="app__service-card-header"><div className="app__service-image">{service.image}</div><div className="app__service-card-info"><h3 className="app__service-title">{service.name}</h3><div className="app__service-category-badge">{service.category}</div></div></div>
                      <div className="app__service-pricing"><div className="app__service-price-section"><div className="app__service-price-main"><span className="app__service-price-current">Desde S/ {service.startingPrice.toFixed(2)}</span></div><div className="app__service-duration"><span className="app__service-duration-icon">⏱️</span><span className="app__service-duration-text">{service.estimatedDuration}</span></div></div></div>
                      <div className="app__service-description"><p>{service.description}</p></div>
                      <div className="app__service-features"><ul className="app__service-features-list">{service.features.slice(0, 3).map((f, i) => <li key={i} className="app__service-feature"><span className="app__service-feature-icon">✓</span>{f}</li>)}{service.features.length > 3 && <li className="app__service-feature app__service-feature--more">+{service.features.length - 3} más</li>}</ul></div>
                      <div className="app__service-rating"><div className="app__service-stars">{renderStars(service.rating)}</div>{typeof service.reviews === 'number' && <span className="app__service-rating-text">{service.rating?.toFixed(1)} ({service.reviews} reseñas)</span>}</div>
                      <div className="app__service-actions">
                         {/* CORREGIDO: Llamada a addToCart con objeto correcto */}
                         <Button variant="primary" className="app__service-book-btn" onClick={() => addToCart({ id: service.id, type: 'service', name: service.name, price: service.startingPrice, image: service.image, imageUrl: undefined, selectedVariant: undefined })}>Agregar al Carrito</Button>
                         <Button variant="outline" size="small" className="app__service-info-btn">Más Info</Button>
                      </div>
                   </div>
                 ))}
                 <div className="app__service-card app__service-card--more" onClick={() => handleNavigation('services')} style={{cursor:'pointer'}}>
                     <div className="app__more-services"><div className="app__more-icon">➕</div><div className="app__more-text">+12 Servicios</div><p className="app__more-subtitle">Descubre todos nuestros servicios</p><Button variant="outline">Ver Todos</Button></div>
                 </div>
               </div>
            </div>
        </section>
     </>
  );

  // --- RENDERIZADO PRINCIPAL ---
  return (
    <div className="app">
      <Header
        siteName="FloresCore"
        onQuoteRequest={handleQuoteRequest}
        phoneNumber="+51 999 888 777"
        onNavigation={handleNavigation}
        currentPage={currentPage}
        isLoggedIn={isLoggedIn}
        user={user ? { name: `${user.firstName} ${user.lastName}`, email: user.email, role: user.role } : null}
        onLogout={handleLogout}
        cartItemCount={getCartItemCount()}
      />
      <main className="app__main">
        {renderPage()}
      </main>
      {/* Footer podría ir aquí */}
    </div>
  );
}

export default App;

