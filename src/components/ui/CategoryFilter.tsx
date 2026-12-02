import { useEffect, useRef, useState } from "react";

import styles from "./CategoryFilter.module.css";
import { CaretDownIcon } from "@phosphor-icons/react";

export function CategoryFilter({
  categories,
  selectedCategoryIds,
  onChange,
}: {
  categories: { id: string; name: string }[];
  selectedCategoryIds: string[] | null;
  onChange: React.Dispatch<React.SetStateAction<string[] | null>>;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const filterButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isFilterOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!filterRef.current?.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
        filterButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterOpen]);
  return (
    <>
      {categories.length > 0 && (
        <div className={styles.categoryFilter} ref={filterRef}>
          <button
            ref={filterButtonRef}
            className={styles.categoryFilterButton}
            type="button"
            aria-haspopup="true"
            aria-expanded={isFilterOpen}
            aria-controls="calendar-category-filter-menu"
            onClick={() => setIsFilterOpen((open) => !open)}
          >
            <p>Filter</p> <CaretDownIcon size={14} weight="bold" />
          </button>
          {isFilterOpen && (
            <div
              className={styles.categoryFilterMenu}
              id="calendar-category-filter-menu"
              role="group"
              aria-label="Kategorien für Details"
            >
              <label
                htmlFor="category-all"
                className={styles.categoryFilterOption}
              >
                <input
                  type="checkbox"
                  id="category-all"
                  checked={selectedCategoryIds === null}
                  onChange={() => onChange(null)}
                />
                <span>Alle</span>
              </label>
              {categories.map((category) => (
                <label
                  key={category.id}
                  className={styles.categoryFilterOption}
                  htmlFor={`category-${category.id}`}
                >
                  <input
                    type="checkbox"
                    id={`category-${category.id}`}
                    checked={
                      selectedCategoryIds?.includes(category.id) ?? false
                    }
                    onChange={() =>
                      onChange((selected) => {
                        if (selected === null) return [category.id];
                        return selected.includes(category.id)
                          ? selected.filter((id) => id !== category.id)
                          : [...selected, category.id];
                      })
                    }
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
