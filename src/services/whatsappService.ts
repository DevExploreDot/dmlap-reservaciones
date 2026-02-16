import apiClient from "./api/api";
import type { SystemSettings } from "@/types/whatsapp-type";

export const SettingService = {
  async getSettings():Promise<SystemSettings[]>{
    try{
      const {data} = await apiClient.get<SystemSettings[]>('settings');
      return data
    }catch (error){
      console.error("Error cargando conFiguraciones: ", error)
      return []
    }
  }
}
