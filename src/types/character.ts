export type Character = {
  id: number;
  nome: string;
  alcunhas?: string[];
  aliases?: string[];
  raca: string | null;
  altura: number | null;
  origem: string | null;
  afiliacao: string[];
  recompensa: number | null;
  akuma_no_mi: string | null;
  haki: string[];
  status: string | null;
  estreia: {
    saga: string | null;
    arco: string | null;
    capitulo: number | null;
  };
};
