import type { ReceptType } from "../types/ReceptType";
import ReceptSor from "./ReceptSor";

interface Props {
  receptek: ReceptType[];
  onSelect: (r: ReceptType) => void;
  kivalasztottId: number | null;
}

export default function ReceptTablazat({
  receptek,
  onSelect,
  kivalasztottId,
}: Props) {
  return (
    <table className="recept-tabla">
      <thead>
        <tr>
          <th>Recept neve</th>
          <th>Kategória</th>
        </tr>
      </thead>
      <tbody>
        {receptek.length === 0 ? (
          <tr>
            <td colSpan={2}>Nincs megjeleníthető recept.</td>
          </tr>
        ) : (
          receptek.map((r) => (
            <ReceptSor
              key={r.id}
              recept={r}
              onSelect={onSelect}
              kivalasztott={r.id === kivalasztottId}
            />
          ))
        )}
      </tbody>
    </table>
  );
}