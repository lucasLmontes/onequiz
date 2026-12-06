"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createCharacterSearchIndex, normalizeSearchTerm, searchCharacters } from "../../lib/characterSearch";
import type { Character } from "../../types/character";
import styles from "./CharacterSearch.module.css";

type CharacterSearchProps = {
  characters: readonly Character[];
  onSelect: (character: Character | null) => void;
  placeholder?: string;
};

export default function CharacterSearch({ characters, onSelect,
  placeholder = "Digite o nome de um personagem...",
}: CharacterSearchProps) {
  const id = useId();
  const inputId = `${id}-input`;
  const listId = `${id}-results`;
  const hintId = `${id}-hint`;
  const areaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const index = useMemo(() => createCharacterSearchIndex(characters), [characters]);
  const { results, total } = useMemo(() => searchCharacters(index, search), [index, search]);
  const expanded = open && !!normalizeSearchTerm(search);
  const active = expanded ? results[activeIndex] : undefined;

  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !areaRef.current?.contains(event.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expanded]);

  function chooseCharacter(character: Character) {
    setSearch(character.nome);
    setOpen(false);
    setActiveIndex(-1);
    onSelect(character);
  }

  function updateSearch(value: string) {
    setSearch(value);
    setOpen(true);
    setActiveIndex(-1);
    onSelect(null);
  }

  return (
    <div className={styles["search-area"]} ref={areaRef}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setActiveIndex(-1);
        }
      }}>
      <label htmlFor={inputId}>Pesquisar personagem</label>
      <div className={styles["search-box"]}>
        <span className={styles["search-icon"]} aria-hidden="true">⌕</span>
        <input
          ref={inputRef}
          id={inputId}
          name="character-search"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls={expanded ? listId : undefined}
          aria-activedescendant={active ? `${id}-option-${active.id}` : undefined}
          aria-describedby={hintId}
          value={search}
          onChange={event => updateSearch(event.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
              setActiveIndex(-1);
            } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && results.length) {
              event.preventDefault();
              const next = !expanded || activeIndex < 0
                ? (event.key === "ArrowDown" ? 0 : results.length - 1)
                : (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
              setOpen(true);
              setActiveIndex(next);
              document.getElementById(`${id}-option-${results[next].id}`)?.scrollIntoView({ block: "nearest" });
            } else if (event.key === "Enter" && active) {
              event.preventDefault();
              chooseCharacter(active);
            }
          }}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
        />
        {search && (
          <button className={styles["clear-button"]} type="button"
            onClick={() => { updateSearch(""); inputRef.current?.focus(); }}
            aria-label="Limpar pesquisa">×</button>
        )}
      </div>
      {expanded && (
        <div className={styles["results-panel"]}>
          {total > 0 && <div className={styles["results-heading"]} role="status">{total} resultado(s) encontrado(s)</div>}
          <div id={listId} role="listbox" aria-label="Pesquisar personagem">
            {results.map((character, position) => (
              <button className={styles["result-option"]} type="button" role="option"
                id={`${id}-option-${character.id}`} key={character.id} tabIndex={-1}
                aria-selected={activeIndex === position}
                onPointerDown={event => event.preventDefault()}
                onClick={() => chooseCharacter(character)}>
                <span className={styles["result-name"]}>{character.nome}</span>
                <span className={styles["result-meta"]}>
                  {character.estreia?.arco ?? "Arco não informado"}
                  {character.estreia?.capitulo ? ` · Cap. ${character.estreia.capitulo}` : ""}
                </span>
                <span className={styles["result-arrow"]} aria-hidden="true">→</span>
              </button>
            ))}
          </div>
          {total === 0 && <div className={styles["empty-results"]} role="status">Nenhum personagem encontrado com esse nome.</div>}
        </div>
      )}
      <div className={styles["search-hint"]} id={hintId}>Pesquise pelo nome e selecione um resultado para ver a ficha completa.</div>
    </div>
  );
}
