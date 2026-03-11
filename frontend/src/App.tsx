import { useState, useEffect, useCallback } from 'react';
import type { Vehicle } from './types';
import { api } from './api';
import VehicleForm from './components/VehicleForm';
import CustomerForm from './components/CustomerForm';
import RentalForm from './components/RentalForm';
import VehicleCatalog from './components/VehicleCatalog';
import './App.css';

type Tab = 'catalog' | 'vehicle-form' | 'customer-form' | 'rental-form';

export default function App() {
  const [tab, setTab] = useState<Tab>('catalog');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | null>(null);

  const loadVehicles = useCallback(async () => {
    try { setVehicles(await api.getVehicles()); }
    catch (e) { console.error(e); }
  }, []);

  useEffect(() => { loadVehicles(); }, [loadVehicles]);

  const handleRent = (vehicleId: number) => {
    setSelectedVehicleId(vehicleId);
    setTab('rental-form');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>RentaCar HN</h1>
          <p>Sistema de Gestion de Alquiler de Vehiculos</p>
        </div>
        <span className="header-badge">HectorVilleda - Asociados</span>
      </header>

      <div className="app-body">
        <nav className="app-sidebar">
          <div className="sidebar-label">Menu</div>
          <button className={`nav-btn ${tab === 'catalog' ? 'active' : ''}`} onClick={() => setTab('catalog')}>
            Catalogo
          </button>
          <div className="sidebar-divider" />
          <div className="sidebar-label" style={{ marginTop: 8 }}>Registros</div>
          <button className={`nav-btn ${tab === 'vehicle-form' ? 'active' : ''}`} onClick={() => setTab('vehicle-form')}>
            Nuevo Vehiculo
          </button>
          <button className={`nav-btn ${tab === 'customer-form' ? 'active' : ''}`} onClick={() => setTab('customer-form')}>
            Nuevo Cliente
          </button>
          <button className={`nav-btn ${tab === 'rental-form' ? 'active' : ''}`} onClick={() => setTab('rental-form')}>
            Nuevo Alquiler
          </button>
        </nav>

        <main className="app-main">
          {tab === 'catalog' && <VehicleCatalog vehicles={vehicles} onRent={handleRent} />}
          {tab === 'vehicle-form' && (
            <VehicleForm onVehicleCreated={() => { loadVehicles(); setTab('catalog'); }} />
          )}
          {tab === 'customer-form' && (
            <CustomerForm onCustomerCreated={() => setTab('catalog')} />
          )}
          {tab === 'rental-form' && (
            <RentalForm
              onRentalCreated={() => { loadVehicles(); setTab('catalog'); }}
              preselectedVehicleId={selectedVehicleId}
            />
          )}
        </main>
      </div>

      <footer className="app-footer">
        Negocios Web II — Sistema de Alquiler de Vehiculos
      </footer>
    </div>
  );
}
