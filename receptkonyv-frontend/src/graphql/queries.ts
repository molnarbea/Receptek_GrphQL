import { gql } from "@apollo/client";

export const GET_RECEPTEK = gql`
  query GetReceptek {
    receptek {
      id
      nev
      kat_id
      kep_eleresi_ut
      leiras
      datum
      kategoria {
        id
        nev
      }
    }
  }
`;

// Kategóriák lekérdezése (select-hez)
export const GET_KATEGORIAK = gql`
  query GetKategoriak {
    kategoriak {
      id
      nev
    }
  }
`;

// Új recept létrehozása (ha kell)
export const CREATE_RECEPT = gql`
  mutation CreateRecept(
    $nev: String!
    $kat_id: ID!
    $kep_eleresi_ut: String!
    $leiras: String!
    $datum: String
  ) {
    createRecept(
      nev: $nev
      kat_id: $kat_id
      kep_eleresi_ut: $kep_eleresi_ut
      leiras: $leiras
      datum: $datum
    ) {
      id
      nev
    }
  }
`;

// Recept törlése (ha kell)
export const DELETE_RECEPT = gql`
  mutation DeleteRecept($id: ID!) {
    deleteRecept(id: $id) {
      id
    }
  }
`;