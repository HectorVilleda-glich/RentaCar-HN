import type { Vehicle } from '../types';

interface Props {
  vehicles: Vehicle[];
  onRent: (vehicleId: number) => void;
}

export default function VehicleCatalog({ vehicles, onRent }: Props) {
  const available = vehicles.filter(v => v.status === 'Disponible').length;
  const rented    = vehicles.filter(v => v.status === 'Alquilado').length;

  return (
    <div className="card">
      <h2>
        Catalogo de Vehiculos
        <span className="card-counter">
          <span className="counter-available">{available} disponibles</span>
          <span className="counter-rented">{rented} alquilados</span>
        </span>
      </h2>

      {vehicles.length === 0 ? (
        <p className="empty">No hay vehiculos registrados.</p>
      ) : (
        <div className="vehicles-grid">
          {vehicles.map(vehicle => {
            const isRented = vehicle.status === 'Alquilado';
            return (
              <div key={vehicle.id} className={`vehicle-card ${isRented ? 'rented' : 'available'}`}>
                <div className="vehicle-info">
                  <h3>{vehicle.brand} {vehicle.model}</h3>
                  <span className="vehicle-year">Año {vehicle.year}</span>
                  <span className={`vehicle-price${isRented ? ' rented-price' : ''}`}>
                    L. {vehicle.pricePerDay.toLocaleString('es-HN')}/dia
                  </span>
                </div>

                <span className="vehicle-badge">{vehicle.status}</span>

                <div className="vehicle-action">
                  {isRented ? (
                    <button className="btn btn-disabled btn-sm" disabled>No disponible</button>
                  ) : (
                    <button className="btn btn-success btn-sm" onClick={() => onRent(vehicle.id)}>
                      Alquilar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
