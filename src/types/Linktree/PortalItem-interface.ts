export interface PortalItem{
  id: number;
  title: string;
  icon: string;
  url: string;
  variant: 'black' | 'light';
  order: number;
  to?: string;
  href?: string;
  type?: boolean;
}


export interface RawPortalItem {
  id: number;
  title: string;
  icon: string | null;
  url: string;
  variant: 'black' | 'light';
  order: number;
  type: string | number;
}
