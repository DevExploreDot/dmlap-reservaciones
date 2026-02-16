// src/types/Settings/Settings.ts

export interface SystemSettings {
  id: number;
  name: string;
  phone: string;
  start_time: string;
  end_time: string;
  whatsapp_notify: string; // El número que necesitamos
  logo: string;
  created_at: string;
  updated_at: string;
}
