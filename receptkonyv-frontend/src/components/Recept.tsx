import type { ReceptType } from "../types/ReceptType";

interface Props {
  recept: ReceptType;
}

export default function Recept({ recept }: Props) {
  return (
    <div className="recept-reszletek">
      <h2>{recept.nev}</h2>
      <p>Kategória: {recept.kategoria?.nev ?? recept.kat_id} </p>
      <p>Dátum: {recept.datum ?? "—"} </p>
      <img src={recept.kep_eleresi_ut} alt={recept.nev} />
      <p>{recept.leiras}</p>
    </div>
  );
}