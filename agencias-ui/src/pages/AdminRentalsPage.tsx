import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Vehicle, listVehiclesApi } from "../api/vehicles.api";
import { type Rental, listRentalsApi, createRentalApi, updateRentalApi, deleteRentalApi } from "../api/rentals.api";

export default function AdminRentalsPage() {
  const [items, setItems] = useState<Rental[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [vehicle, setVehicle] = useState<number>(0);
  const [customerName, setCustomerName] = useState("");
  const [total, setTotal] = useState<number | string>(0);
  const [status, setStatus] = useState("ACTIVE");

  const load = async () => {
    try {
      setError("");
      const data = await listRentalsApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar alquileres.");
    }
  };

  const loadVehicles = async () => {
    try {
      const data = await listVehiclesApi();
      setVehicles(data.results);
      if (!vehicle && data.results.length > 0) setVehicle(data.results[0].id);
    } catch {
    }
  };

  useEffect(() => { load(); loadVehicles(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!vehicle) return setError("Seleccione un vehículo");
      if (!customerName.trim()) return setError("Cliente es requerido");

      const payload = {
        vehicle: Number(vehicle),
        customer_name: customerName.trim(),
        total: Number(total),
        status: status,
      };

      if (editId) await updateRentalApi(editId, payload);
      else await createRentalApi(payload);

      setEditId(null);
      setCustomerName("");
      setTotal(0);
      await load();
    } catch {
      setError("No se pudo guardar alquiler.");
    }
  };

  const startEdit = (r: Rental) => {
    setEditId(r.id);
    setVehicle(r.vehicle);
    setCustomerName(r.customer_name);
    setTotal(r.total);
    setStatus(r.status);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteRentalApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar alquiler.");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Alquileres (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <FormControl sx={{ width: 260 }}>
              <InputLabel id="vehicle-label">Vehículo</InputLabel>
              <Select
                labelId="vehicle-label"
                label="Vehículo"
                value={vehicle}
                onChange={(e) => setVehicle(Number(e.target.value))}
              >
                {vehicles.map((v) => (
                  <MenuItem key={v.id} value={v.id}>
                    {v.brand} - {v.plate}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="Cliente" value={customerName} onChange={(e) => setCustomerName(e.target.value)} fullWidth />
            <TextField label="Total" type="number" value={total} onChange={(e) => setTotal(e.target.value)} sx={{ width: 160 }} />
            
            <FormControl sx={{ width: 200 }}>
              <InputLabel id="status-label">Estado</InputLabel>
              <Select
                labelId="status-label"
                label="Estado"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="RESERVED">Reservado</MenuItem>
                <MenuItem value="ACTIVE">Activo</MenuItem>
                <MenuItem value="CLOSED">Cerrado</MenuItem>
                <MenuItem value="CANCELLED">Cancelado</MenuItem>
              </Select>
            </FormControl>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setCustomerName(""); setTotal(0); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); loadVehicles(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Vehículo ID</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.id}</TableCell>
                <TableCell>{r.vehicle}</TableCell>
                <TableCell>{r.customer_name}</TableCell>
                <TableCell>${r.total}</TableCell>
                <TableCell>{r.status}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(r)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(r.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
