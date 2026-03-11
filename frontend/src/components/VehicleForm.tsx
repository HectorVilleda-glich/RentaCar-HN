import { useState } from 'react';
import { api } from '../api';

interface Props { onVehicleCreated: () => void; }

export default function VehicleForm({ onVehicleCreated }: Props) {
  const [form, setForm] = useState({ model: '', brand: '', year: '', pricePerDay: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await api.createVehicle({ model: form.model, brand: form.brand, year: Number(form.year), pricePerDay: Number(form.pricePerDay) });
      setMessage({ type: 'success', text: 'Vehiculo registrado exitosamente.' });
      setForm({ model: '', brand: '', year: '', pricePerDay: '' });
      onVehicleCreated();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Registrar Nuevo Vehiculo</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Marca</label>
            <input type="text" placeholder="Toyota" value={form.brand}
              onChange={e => setForm({ ...form, brand: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Modelo</label>
            <input type="text" placeholder="Corolla" value={form.model}
              onChange={e => setForm({ ...form, model: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Año</label>
            <input type="number" placeholder="2023" value={form.year}
              onChange={e => setForm({ ...form, year: e.target.value })} min="1990" max="2030" required />
          </div>
          <div className="form-group">
            <label>Precio por dia (L.)</label>
            <input type="number" placeholder="1200" value={form.pricePerDay}
              onChange={e => setForm({ ...form, pricePerDay: e.target.value })} min="1" step="0.01" required />
          </div>
        </div>
        {message && <div className={`alert alert-${message.type}`} style={{ marginBottom: 16 }}>{message.text}</div>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrar Vehiculo'}
          </button>
        </div>
      </form>
    </div>
  );
}
