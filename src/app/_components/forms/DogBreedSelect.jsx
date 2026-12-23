// The quote form's dog breed picker: a searchable list (Headless UI's Combobox). Typing filters
// the breeds after a short pause, matching any typed word; ✕ clears the choice. The chosen breed
// is sent with the form through a hidden dog_breed input.
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";

import styles from "@/app/_styling/quote_form.module.css";

const SEARCH_DELAY_MS = 200;

// The breeds containing any of the query's words, or every breed for an empty query.
function filterBreeds(breeds, query) {
  const words = query.toLowerCase().trim().split(/\s+/);
  if (query.trim() === "") return breeds;
  return breeds.filter((breed) => {
    const breedLower = breed.toLowerCase();
    return words.some((word) => breedLower.includes(word));
  });
}

export default function DogBreedSelect({ value, onChange, options }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // The list filters once typing pauses, not on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const filteredOptions = filterBreeds(options, debouncedQuery);

  function clearSelection() {
    onChange("");
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div>
      <Combobox value={value} onChange={onChange}>
        <input type="hidden" name="dog_breed" value={value || ""} />
        <div className={styles.dogBreedInputContainer}>
          <ComboboxInput
            ref={inputRef}
            className={styles.formInput}
            id={styles.dogBreedInput}
            placeholder="Search & select a breed"
            onChange={(event) => setQuery(event.target.value)}
            displayValue={(breed) => breed}
          />
          {value && (
            <button
              className={styles.dogBreedButton}
              type="button"
              onClick={clearSelection}
              aria-label="Clear breed selection"
            >
              ✕
            </button>
          )}
        </div>

        <ComboboxOptions className={styles.suggestionList}>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((breed) => (
              <ComboboxOption
                className={styles.suggestionItem}
                key={breed}
                value={breed}
              >
                {breed}
              </ComboboxOption>
            ))
          ) : (
            <div className={styles.noMatches}>No matches found</div>
          )}
        </ComboboxOptions>
      </Combobox>
    </div>
  );
}
