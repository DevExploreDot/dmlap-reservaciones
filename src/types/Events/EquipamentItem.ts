export interface EquipamentItem {
  id: number;
  name: string;
  cantidad: string;
  service_description: string | null;
}

export interface SelectedQty {
  id: number;
  quantity: number;
  name?: string; // Opcional para las pantallas
}

export interface SelectedQty {
  id: number;
  quantity: number;
  name?: string; // <--- ESTO ES VITAL. El "?" permite que los equipos de la API no lo tengan y las pantallas sí.
}
