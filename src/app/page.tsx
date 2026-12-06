"use client";

import { useState } from "react";
import CharacterSearch from "../components/CharacterSearch/CharacterSearch";
import type { Character } from "../types/character";
import charactersData from "../data/personagens_east_blue_relevantes.json";

const characters: Character[] = charactersData;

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
  const [searchVersion, setSearchVersion] = useState(0);
  const [selected, setSelected] = useState<Character | null>(null);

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

        <CharacterSearch
          key={searchVersion}
          characters={characters}
          onSelect={setSelected}
        />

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
                setSearchVersion(version => version + 1);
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
