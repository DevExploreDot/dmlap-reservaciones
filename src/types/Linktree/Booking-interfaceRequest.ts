export interface BookingRequest {
  codigo: string;
  guest_count: number;
  booking_date: string; // Formato YYYY-MM-DD
  booking_time: string; // Formato HH:mm:ss
  customer_name: string;
  phone_number: string;
  notes?: string;
}
export interface BookingResponse {
  message: string;
  send_wp: boolean;
  data:{
    codigo: string;
    guest_count: number;
    booking_date: string; // Formato YYYY-MM-DD
    booking_time: string; // Formato HH:mm:ss
    customer_name: string;
    phone_number: string;
    notes?: string;
  }
  // Agrega aquí cualquier otro campo que devuelva tu API
}
