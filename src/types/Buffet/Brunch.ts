// src/types/Buffet/Brunch.ts

export interface BrunchCreateRequest {
  name: string;
  phone: string;
  amount: number;         // Cantidad de personas (en tu JSON es "amount")
  type: string;           // Tipo de acontecimiento
  date_branch: string | null | undefined;
  time_branch: string | null | undefined;
  price: number;
}

/**
 * Representa el objeto "data" que devuelve la API
 */
export interface BrunchData extends BrunchCreateRequest {
  id: number;
  created_at: string;
  updated_at: string;
}

/**
 * Representa la respuesta completa del servidor
 */
export interface BrunchResponse {
  message: string;
  send_wp: boolean; // Crucial para mostrar o no el botón de WhatsApp
  data: BrunchData;
}
