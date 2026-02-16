import type { BookingRequest, BookingResponse } from '@/types/Linktree/Booking-interfaceRequest';
import apiClient from './api/api';
import axios from 'axios';

// services/bookingService.ts
export const bookingService = {
  async createBooking(bookingData: BookingRequest): Promise<BookingResponse> {
    try {
      const { data } = await apiClient.post<BookingResponse>('bookings', bookingData);
      return data;
    } catch (error: unknown) {
      // Verificamos si es un error de Axios para acceder a la respuesta del servidor
      if (axios.isAxiosError(error)) {
        console.error("Error del Servidor (500):", error.response?.data || error.message);

        // Si el servidor devolvió un mensaje de error específico, lo lanzamos
        throw new Error(error.response?.data?.message || "Error interno del servidor");
      }

      // Si no es un error de Axios, lanzamos un error genérico
      throw new Error("Ocurrió un error inesperado al procesar la reserva");
    }
  }
};
