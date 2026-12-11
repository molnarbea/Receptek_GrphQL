import type { KategoriaType } from "./KategoriaType";

export interface ReceptType {
  id: number;
  nev: string;
  kat_id: number;
  kep_eleresi_ut: string;
  leiras: string;
  datum: string;              
  kategoria: KategoriaType;   
}