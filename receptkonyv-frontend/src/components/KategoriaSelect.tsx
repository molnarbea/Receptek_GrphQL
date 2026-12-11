import { useQuery } from "@apollo/client/react";
import { GET_KATEGORIAK } from "../graphql/queries";
import type { KategoriaType } from "../types/KategoriaType";

interface GetKategoriakData {
  kategoriak: KategoriaType[];
}

interface Props {
  onValtozas: (kat_id: number | null) => void;
}

export default function KategoriaSelect({ onValtozas }: Props) {
  const { data, loading } = useQuery<GetKategoriakData>(GET_KATEGORIAK);

  if (loading) return <p>Kategóriák betöltése…</p>;
  if (!data) return null;   

  return (
    <label className="kategoria-select">
      Kategória:{" "}
      <select
        onChange={(e) =>
          onValtozas(e.target.value ? Number(e.target.value) : null)
        }
      >
        <option value="">Összes</option>
        {data.kategoriak.map((k) => (
          <option key={k.id} value={k.id}>
            {k.nev}
          </option>
        ))}
      </select>
    </label>
  );
}