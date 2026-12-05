"use client";

import { useMemo, useState } from "react";
import charactersData from "../data/personagens_east_blue_relevantes.json";

type Character = {
  id: number;
  nome: string;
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

const characters = charactersData as Character[];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function display(value: string | null | undefined) {
  return value && value.trim() ? value : "Não informado";
}

function formatBounty(value: number | null) {
  if (value === null) return "Não informada";
  if (value === 0) return "Sem recompensa";
  return `${value.toLocaleString("pt-BR")} ฿`;
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="detail">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children}</span>
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Character | null>(null);

  const results = useMemo(() => {
    const term = normalize(search);
    if (!term) return [];
    return characters
      .filter((character) => normalize(character.nome).includes(term))
      .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))
      .slice(0, 10);
  }, [search]);

  function chooseCharacter(character: Character) {
    setSelected(character);
    setSearch(character.nome);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">☠</div>
        <h1>OneQuiz</h1>
        <p>O conhecimento é o maior tesouro</p>
      </header>

      <section className="main-content">
        <div className="intro">
          <span className="eyebrow">ARQUIVO DE PERSONAGENS</span>
          <h2>Encontre sua próxima aventura</h2>
          <p>Pesquise um personagem e consulte as informações registradas na base de dados.</p>
        </div>

        <div className="search-area">
          <label htmlFor="character-search">Pesquisar personagem</label>
          <div className="search-box">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              id="character-search"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setSelected(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && results.length > 0) {
                  chooseCharacter(results[0]);
                }
              }}
              placeholder="Digite o nome de um personagem..."
              autoComplete="off"
            />
            {search && (
              <button
                className="clear-button"
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelected(null);
                }}
                aria-label="Limpar pesquisa"
              >
                ×
              </button>
            )}
          </div>

          {search.trim() && !selected && (
            <div className="results-panel">
              {results.length > 0 ? (
                <>
                  <div className="results-heading">{results.length} resultado(s) encontrado(s)</div>
                  {results.map((character) => (
                    <button
                      className="result-option"
                      type="button"
                      key={character.id}
                      onClick={() => chooseCharacter(character)}
                    >
                      <span className="result-name">{character.nome}</span>
                      <span className="result-meta">
                        {character.estreia?.arco ?? "Arco não informado"}
                        {character.estreia?.capitulo ? ` · Cap. ${character.estreia.capitulo}` : ""}
                      </span>
                      <span className="result-arrow">→</span>
                    </button>
                  ))}
                </>
              ) : (
                <div className="empty-results">Nenhum personagem encontrado com esse nome.</div>
              )}
            </div>
          )}
          <div className="search-hint">Pesquise pelo nome e selecione um resultado para ver a ficha completa.</div>
        </div>

        {selected ? (
          <section className="character-card" aria-live="polite">
            <div className="card-topline">
              <span>FICHA DO PERSONAGEM</span>
              <span className="character-id">REGISTRO #{String(selected.id).padStart(3, "0")}</span>
            </div>
            <div className="character-heading">
              <div className="wanted-stamp">WANTED<br /><span>海賊</span></div>
              <div>
                <h3>{selected.nome}</h3>
                <p>{display(selected.afiliacao?.join(" · "))}</p>
              </div>
            </div>
            <div className="details-grid">
              <Detail label="Raça">{display(selected.raca)}</Detail>
              <Detail label="Altura">{selected.altura ? `${selected.altura.toLocaleString("pt-BR")} cm` : "Não informada"}</Detail>
              <Detail label="Origem">{display(selected.origem)}</Detail>
              <Detail label="Recompensa">{formatBounty(selected.recompensa)}</Detail>
              <Detail label="Akuma no Mi">{display(selected.akuma_no_mi)}</Detail>
              <Detail label="Haki">{selected.haki?.length ? selected.haki.join(", ") : "Nenhum registrado"}</Detail>
              <Detail label="Status">{display(selected.status)}</Detail>
              <Detail label="Estreia">
                {[selected.estreia?.saga, selected.estreia?.arco, selected.estreia?.capitulo ? `Cap. ${selected.estreia.capitulo}` : null]
                  .filter(Boolean)
                  .join(" · ") || "Não informada"}
              </Detail>
            </div>
            <button
              className="back-button"
              type="button"
              onClick={() => {
                setSelected(null);
                setSearch("");
              }}
            >
              ← Nova pesquisa
            </button>
          </section>
        ) : (
          <div className="empty-state">
            <div className="compass">✥</div>
            <p>O mar está cheio de mistérios.</p>
            <span>Comece digitando o nome de um personagem.</span>
          </div>
        )}

        <div className="database-note">
          <span className="note-dot" />
          Base local carregada · {characters.length} personagens disponíveis
        </div>
      </section>

      <footer className="footer">
        <span>ONEQUIZ</span>
        <span>FASE DE TESTE · EAST BLUE</span>
      </footer>
    </main>
  );
}
