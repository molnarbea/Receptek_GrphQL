import type { ReceptType } from "../types/ReceptType";

interface Props {
  recept: ReceptType;
  onSelect: (r: ReceptType) => void;
  kivalasztott: boolean;
}

export default function ReceptSor({ recept, onSelect, kivalasztott }: Props) {
  return (
    <tr onClick={() => onSelect(recept)} className={kivalasztott ? "kivalasztott" : ""}>
      <td>{recept.nev}</td>
      <td>{recept.kategoria?.nev ?? recept.kat_id}</td>
    </tr>
  );
}