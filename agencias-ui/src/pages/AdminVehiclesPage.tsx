import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControlLabel, Checkbox
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Vehicle, listVehiclesApi, createVehicleApi, updateVehicleApi, deleteVehicleApi } from "../api/vehicles.api";

export default function AdminVehiclesPage() {
  const [items, setItems] = useState<Vehicle[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [dailyRate, setDailyRate] = useState<number | string>(0);
  const [isAvailable, setIsAvailable] = useState(true);

  const load = async () => {
    try {
      setError("");
      const data = await listVehiclesApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar vehículos. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!plate.trim() || !brand.trim()) return setError("Placa y Marca requeridos");

      const payload = {
        plate: plate.trim(),
        brand: brand.trim(),
        daily_rate: Number(dailyRate),
        is_available: isAvailable,
      };

      if (editId) await updateVehicleApi(editId, payload);
      else await createVehicleApi(payload);

      setPlate("");
      setBrand("");
      setDailyRate(0);
      setIsAvailable(true);
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar vehículo. ¿Permisos?");
    }
  };

  const startEdit = (v: Vehicle) => {
    setEditId(v.id);
    setPlate(v.plate);
    setBrand(v.brand);
    setDailyRate(v.daily_rate);
    setIsAvailable(v.is_available);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteVehicleApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar vehículo. ¿Alquileres asociados?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Vehículos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="Placa" value={plate} onChange={(e) => setPlate(e.target.value)} />
          <TextField label="Marca" value={brand} onChange={(e) => setBrand(e.target.value)} />
          <TextField label="Tarifa Diaria" type="number" value={dailyRate} onChange={(e) => setDailyRate(e.target.value)} />
          <FormControlLabel 
            control={<Checkbox checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)} />} 
            label="Disponible" 
          />
          <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
          <Button variant="outlined" onClick={() => { setEditId(null); setPlate(""); setBrand(""); setDailyRate(0); setIsAvailable(true); }}>Limpiar</Button>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Placa</TableCell>
              <TableCell>Marca</TableCell>
              <TableCell>Tarifa</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.plate}</TableCell>
                <TableCell>{v.brand}</TableCell>
                <TableCell>${v.daily_rate}</TableCell>
                <TableCell>{v.is_available ? "Sí" : "No"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
