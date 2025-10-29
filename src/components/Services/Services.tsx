// src/components/Services/Services.tsx
import React, { useState, useEffect } from "react";
import Button from "../Button";
import { getServices } from "../../services/api";
// Define Service type here if not exported from apiTypes
export type Service = {
  id: number;
  name: string;
  description: string;
  startingPrice: number;
};
import "./Services.less";

export interface ServicesProps {
  onAddToCart?: (item: any) => void;
}

const Services: React.FC<ServicesProps> = ({ onAddToCart }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getServices()
      .then((data) =>
        setServices(
          data.map((service: any) => ({
            id: Number(service.id),
            name: service.name,
            description: service.description,
            startingPrice: service.startingPrice,
          }))
        )
      )
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Error al cargar servicios"
        )
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services">
      {loading && <div>Cargando servicios...</div>}
      {error && <div>Error: {error}</div>}
      {!loading && !error && (
        <div>
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <Button
                onClick={() =>
                  onAddToCart &&
                  onAddToCart({
                    id: service.id,
                    name: service.name,
                    price: service.startingPrice,
                  })
                }
              >
                Agregar al carrito
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;
