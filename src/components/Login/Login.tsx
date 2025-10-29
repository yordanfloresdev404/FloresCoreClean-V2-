// src/components/Login/Login.tsx
import React, { useState } from "react";
import Button from "../Button";
import { loginUser, registerUser } from "../../services/api"; // Importa la función de la API
import type {
  LoginCredentials,
  AuthResponse,
  RegisterRequest,
} from "../../types/apiTypes"; // Importa los tipos necesarios
import "./Login.less";

// Interfaz de Props actualizada para onLogin
export interface LoginProps {
  className?: string;
  onLogin?: (authData: AuthResponse) => void; // Espera AuthResponse (token + user)
  onRegister?: () => void; // Mantenemos por si se implementa luego
  onForgotPassword?: () => void; // Mantenemos por si se implementa luego
}

// Mantenemos la interfaz local para el formulario si es útil
export interface LoginFormCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

const Login: React.FC<LoginProps> = ({
  className = "",
  onLogin,
  // onRegister, // Descomentar si se implementa registro
  // onForgotPassword // Descomentar si se implementa recuperación
}) => {
  const [formMode, setFormMode] = useState<"login" | "register" | "forgot">(
    "login"
  );
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phone: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null); // Nuevo estado para errores de API

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    setApiError(null); // Limpia errores de API al validar de nuevo

    if (!formData.email) {
      newErrors.email = "El correo electrónico es requerido";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Ingresa un correo electrónico válido";
    }

    if (formMode !== "forgot") {
      if (!formData.password) {
        newErrors.password = "La contraseña es requerida";
      } else if (formMode === "register" && formData.password.length < 6) {
        // Puedes ajustar la longitud mínima según tu backend
        newErrors.password = "La contraseña debe tener al menos 6 caracteres";
      }
    }

    if (formMode === "register") {
      if (!formData.firstName) newErrors.firstName = "El nombre es requerido";
      if (!formData.lastName)
        newErrors.lastName = "Los apellidos son requeridos";
      if (!formData.phone) newErrors.phone = "El teléfono es requerido";
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Las contraseñas no coinciden";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- handleSubmit MODIFICADO CORRECTAMENTE ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setApiError(null);

    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      if (response.token) {
        localStorage.setItem("authToken", response.token);
        // Guarda el usuario en localStorage si lo necesitas
        if (response.usuario) {
          localStorage.setItem("userData", JSON.stringify(response.usuario));
        }
        console.log("Login exitoso:", response);

        if (onLogin) onLogin(response);
      } else {
        console.error("Respuesta de login inválida:", response);
        setApiError("Respuesta de login inválida");
      }
    } catch (error: any) {
      console.error("Error de login:", error.message);
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Limpia error de validación cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    // Limpia error de API al modificar cualquier campo
    if (apiError) {
      setApiError(null);
    }
  };

  // --- Funciones de renderizado (sin cambios lógicos) ---
  const renderLoginForm = () => (
    <>
      <div className="login__form-group">
        <label className="login__label" htmlFor="email">
          Correo Electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={`login__input ${
            errors.email ? "login__input--error" : ""
          }`}
          placeholder="ejemplo@correo.com"
          required
          disabled={isLoading}
        />
        {errors.email && <span className="login__error">{errors.email}</span>}
      </div>
      <div className="login__form-group">
        <label className="login__label" htmlFor="password">
          Contraseña
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          className={`login__input ${
            errors.password ? "login__input--error" : ""
          }`}
          placeholder="••••••••"
          required
          disabled={isLoading}
        />
        {errors.password && (
          <span className="login__error">{errors.password}</span>
        )}
      </div>
      <div className="login__form-options">
        <label className="login__checkbox-label">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleInputChange}
            className="login__checkbox"
            disabled={isLoading}
          />
          <span className="login__checkbox-text">Recordarme</span>
        </label>
        <button
          type="button"
          className="login__link"
          onClick={() => setFormMode("forgot")}
          disabled={isLoading}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>
    </>
  );

  const renderRegisterForm = () => (
    <>
      <div className="login__form-row">
        <div className="login__form-group">
          <label className="login__label" htmlFor="firstName">
            Nombre
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            className={`login__input ${
              errors.firstName ? "login__input--error" : ""
            }`}
            placeholder="Tu nombre"
            required
            disabled={isLoading}
          />
          {errors.firstName && (
            <span className="login__error">{errors.firstName}</span>
          )}
        </div>
        <div className="login__form-group">
          <label className="login__label" htmlFor="lastName">
            Apellidos
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            className={`login__input ${
              errors.lastName ? "login__input--error" : ""
            }`}
            placeholder="Tus apellidos"
            required
            disabled={isLoading}
          />
          {errors.lastName && (
            <span className="login__error">{errors.lastName}</span>
          )}
        </div>
      </div>
      <div className="login__form-group">
        <label className="login__label" htmlFor="email">
          Correo Electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={`login__input ${
            errors.email ? "login__input--error" : ""
          }`}
          placeholder="ejemplo@correo.com"
          required
          disabled={isLoading}
        />
        {errors.email && <span className="login__error">{errors.email}</span>}
      </div>
      <div className="login__form-group">
        <label className="login__label" htmlFor="phone">
          Teléfono
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          className={`login__input ${
            errors.phone ? "login__input--error" : ""
          }`}
          placeholder="+51 999 888 777"
          required
          disabled={isLoading}
        />
        {errors.phone && <span className="login__error">{errors.phone}</span>}
      </div>
      <div className="login__form-row">
        <div className="login__form-group">
          <label className="login__label" htmlFor="password">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className={`login__input ${
              errors.password ? "login__input--error" : ""
            }`}
            placeholder="••••••••"
            required
            disabled={isLoading}
          />
          {errors.password && (
            <span className="login__error">{errors.password}</span>
          )}
        </div>
        <div className="login__form-group">
          <label className="login__label" htmlFor="confirmPassword">
            Confirmar Contraseña
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            className={`login__input ${
              errors.confirmPassword ? "login__input--error" : ""
            }`}
            placeholder="••••••••"
            required
            disabled={isLoading}
          />
          {errors.confirmPassword && (
            <span className="login__error">{errors.confirmPassword}</span>
          )}
        </div>
      </div>
    </>
  );

  const renderForgotForm = () => (
    <div className="login__form-group">
      <label className="login__label" htmlFor="email">
        Correo Electrónico
      </label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        className={`login__input ${errors.email ? "login__input--error" : ""}`}
        placeholder="ejemplo@correo.com"
        required
        disabled={isLoading}
      />
      {errors.email && <span className="login__error">{errors.email}</span>}
      <p className="login__help-text">
        Te enviaremos un enlace para restablecer tu contraseña.
      </p>
    </div>
  );

  const getFormTitle = () => {
    switch (formMode) {
      case "register":
        return "Crear Cuenta";
      case "forgot":
        return "Recuperar Contraseña";
      default:
        return "Iniciar Sesión";
    }
  };

  const getSubmitButtonText = () => {
    if (isLoading) return "Procesando...";
    switch (formMode) {
      case "register":
        return "Crear Cuenta";
      case "forgot":
        return "Enviar Enlace";
      default:
        return "Iniciar Sesión";
    }
  };

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <div className={`login ${className}`}>
      <div className="login__container">
        <div className="login__card">
          <div className="login__header">
            <h1 className="login__title">{getFormTitle()}</h1>
            <p className="login__subtitle">
              {formMode === "login" &&
                "Accede a tu cuenta para gestionar tus pedidos"}
              {formMode === "register" &&
                "Únete a nosotros y disfruta de beneficios exclusivos"}
              {formMode === "forgot" &&
                "No te preocupes, te ayudamos a recuperar tu acceso"}
            </p>
          </div>

          <form className="login__form" onSubmit={handleSubmit}>
            {/* Mostrar error de API */}
            {apiError && (
              <div
                style={{
                  color: "#dc3545",
                  backgroundColor: "rgba(220, 53, 69, 0.1)",
                  border: "1px solid rgba(220, 53, 69, 0.2)",
                  padding: "0.75rem",
                  borderRadius: "0.375rem",
                  marginBottom: "1rem",
                  textAlign: "center",
                  fontSize: "0.875rem",
                }}
              >
                {apiError}
              </div>
            )}

            {formMode === "login" && renderLoginForm()}
            {formMode === "register" && renderRegisterForm()}
            {formMode === "forgot" && renderForgotForm()}

            <Button
              type="submit"
              variant="primary"
              size="large"
              className="login__submit-btn"
              disabled={isLoading}
            >
              {getSubmitButtonText()}
            </Button>
          </form>

          {/* Footer, Divider, Social se mantienen */}
          <div className="login__footer">
            {formMode === "login" && (
              <p className="login__footer-text">
                ¿No tienes cuenta?{" "}
                <button
                  type="button"
                  className="login__link"
                  onClick={() => setFormMode("register")}
                  disabled={isLoading}
                >
                  Regístrate aquí
                </button>
              </p>
            )}
            {formMode === "register" && (
              <p className="login__footer-text">
                ¿Ya tienes cuenta?{" "}
                <button
                  type="button"
                  className="login__link"
                  onClick={() => setFormMode("login")}
                  disabled={isLoading}
                >
                  Inicia sesión
                </button>
              </p>
            )}
            {formMode === "forgot" && (
              <p className="login__footer-text">
                ¿Recordaste tu contraseña?{" "}
                <button
                  type="button"
                  className="login__link"
                  onClick={() => setFormMode("login")}
                  disabled={isLoading}
                >
                  Volver al login
                </button>
              </p>
            )}
          </div>
          <div className="login__divider">
            <span>o</span>
          </div>
          <div className="login__social">
            <Button
              variant="outline"
              className="login__social-btn"
              onClick={() => alert("Login con Google próximamente")}
              disabled={isLoading}
            >
              <span className="login__social-icon">📧</span> Continuar con
              Google
            </Button>
            <Button
              variant="outline"
              className="login__social-btn"
              onClick={() => alert("Login con Facebook próximamente")}
              disabled={isLoading}
            >
              <span className="login__social-icon">📘</span> Continuar con
              Facebook
            </Button>
          </div>
        </div>{" "}
        {/* Fin login__card */}
        {/* Benefits Section se mantiene */}
        <div className="login__benefits">
          <h3 className="login__benefits-title">¿Por qué crear una cuenta?</h3>
          <ul className="login__benefits-list">
            {/* ... (items de beneficios) ... */}
          </ul>
        </div>
      </div>{" "}
      {/* Fin login__container */}
    </div> /* Fin login */
  );
};

export default Login;

