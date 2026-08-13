import { http } from "./http";
import { type Paginated } from "./vehicles.api";

export type Rental = {
  id: number;
  vehicle: number;
  vehicle_details?: any; // Para mostrar info en tabla si el backend lo retorna anidado
  customer_name: string;
  total: string | number;
  status: string;
  created_at?: string;
};

export async function listRentalsApi() {
  const { data } = await http.get<Paginated<Rental>>("/api/rentals/");
  return data;
}

export async function createRentalApi(payload: Omit<Rental, "id" | "created_at">) {
  const { data } = await http.post<Rental>("/api/rentals/", payload);
  return data;
}

export async function updateRentalApi(id: number, payload: Partial<Rental>) {
  const { data } = await http.put<Rental>(`/api/rentals/${id}/`, payload);
  return data;
}

export async function deleteRentalApi(id: number) {
  await http.delete(`/api/rentals/${id}/`);
}
