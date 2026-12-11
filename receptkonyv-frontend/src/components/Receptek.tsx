import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_RECEPTEK } from "../graphql/queries";
import type { ReceptType } from "../types/ReceptType";
import KategoriaSelect from "./KategoriaSelect";
import ReceptTablazat from "./ReceptTablazat";
import Recept from "./Recept";

interface GetReceptekData {
  receptek: ReceptType[];
}

export default function Receptek() {
  const { data, loading, error } = useQuery<GetReceptekData>(GET_RECEPTEK);

  const [szuroKat, setSzuroKat] = useState<number | null>(null);
  const [kivalasztott, setKivalasztott] = useState<ReceptType | null>(null);

  if (loading) return <p><i>Receptek betöltése…</i></p>;
  if (error) return <p><i>Hiba: {error.message}</i></p>;
  if (!data) return null;

  const receptekLista: ReceptType[] = data.receptek;

  const szurtLista = szuroKat
    ? receptekLista.filter((r) => r.kat_id === szuroKat)
    : receptekLista;

  const handleKategoriaValtozas = (ujKat: number | null) => {
    setSzuroKat(ujKat);
    setKivalasztott(null);
  };

  return (
    <>
      <h1>Receptkönyv</h1>

      <KategoriaSelect onValtozas={handleKategoriaValtozas} />

      <ReceptTablazat
        receptek={szurtLista}
        onSelect={setKivalasztott}
        kivalasztottId={kivalasztott?.id ?? null}
      />

      {kivalasztott && <Recept recept={kivalasztott} />}
    </>
  );
}