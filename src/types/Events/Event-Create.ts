// Estructura dinámica para el checklist: { "Nombre del Equipo": cantidad }
export interface EventCheckList {
  [key: string]: number;
}



// Lo que el servidor nos devuelve (Response)
export interface EventDataResponse extends EventCreateRequest {
  id: number;
  created_at?: string;
}

export interface EventCreateResponse {
  message: string;
  data: EventDataResponse;
}

// src/types/Events/Event-Create.ts

export interface EventCreateRequest {
  name: string;
  phone: string;
  amount: number;
  event: string;
  date: string;
  check_list: Record<string, number>;
  amount_guests: number;
  start_time: string;
  end_time: string;
}

export interface EventBookingResponse {
  message: string;
  send_wp: boolean; // CRÍTICO para tu validación
  data: {
    id: number;
    name: string;
    phone: string;
    amount: number;
    event: string;
    date: string;
    check_list: Record<string, number>;
    amount_guests: number;
    start_time: string;
    end_time: string;
    updated_at: string;
    created_at: string;
  };
}
