import { ENV } from '@/config/env'
import type { PortalItem, RawPortalItem } from '@/types/Linktree/PortalItem-interface';
// Ejemplo rápido para asegurar que devuelva algo
export const portalService = {
  async getPortalItems(): Promise<PortalItem[]> {
    try {
      const response = await fetch(`${ENV.API_URL}custom-links`);

      if (!response.ok) throw Error('Error al conectar con la API');

      const data: RawPortalItem[] = await response.json();

      // 1. Mapeamos y normalizamos las URLs primero
      const items = data.map((item: RawPortalItem): PortalItem => {
        const { path, isExternal } = normalizeUrl(item.url);

        return {
          id: item.id,
          title: item.title,
          icon: item.icon ?? 'lucide:link',
          url: item.url,
          variant: item.variant,
          order: item.order, // Este es el campo que usaremos para ordenar
          to: !isExternal ? path : undefined,
          href: isExternal ? path : undefined,
          type: isExternal
        };
      });

      // 2. ORDENAMIENTO: Aquí ordenamos de menor a mayor (0, 1, 2...)
      return items.sort((a, b) => a.order - b.order);

    } catch (error) {
      console.error("Error en portalService:", error);
      return [];
    }
  }


};
/**
 * Función de utilidad para limpiar URLs.
 * Detecta si el link es interno (misma app) o externo (redes sociales, etc.)
 */
const normalizeUrl = (rawUrl: string) => {
  const currentOrigin = window.location.origin;
  const propDomain = "https://form-reserva.vercel.app"; // Tu dominio oficial
  if(rawUrl.startsWith(currentOrigin) || rawUrl.startsWith(propDomain)){
    const path = rawUrl.replace(currentOrigin,'').replace(propDomain, '');
    return {
      path:path.startsWith('/')? path: `/${path}`,
      isExternal: false
    };
  }
  if(rawUrl.startsWith('/')){
    return { path: rawUrl, isExternal : false};
  }
  return { path: rawUrl, isExternal: true};
}
