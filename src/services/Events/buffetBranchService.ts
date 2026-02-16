import type { EventType } from "@/types/Events/events-type"
import apiClient from "../api/api"
import type { BrunchCreateRequest, BrunchResponse } from "@/types/Buffet/Brunch";
export const AcontecimientoService = {
  async getTypeAcontecimiento(): Promise<EventType[]>{
    try{
      const { data } = await apiClient.get<EventType[]>('buffet-services');
      return data
    }catch(error){
      console.log("Error cargadno el tipo de acontecimiento ", error);
      return []
    }
  },

  async storeBrunch(payload: BrunchCreateRequest): Promise<BrunchResponse> {
    try {
      // Usamos 'apiClient' en lugar de 'axios' para ser consistentes
     const cleanPayload = JSON.parse(JSON.stringify(payload));

    const { data } = await apiClient.post<BrunchResponse>('brunches', cleanPayload);
    return data;
    } catch (error) {
      console.error("Error al guardar el brunch", error)
      throw error // Re-lanzamos para manejarlo en el componente/composable
    }
  }

}
