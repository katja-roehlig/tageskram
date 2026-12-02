import { CSSProperties } from "react";
import { useTracker } from "../../app/TrackerProvider";
import styles from "./DayDetails.module.css";

// Diese Details werden in der Woche ins Akkordeon geschoben, im Monat nach unten
export function DayDetails({
  dayKey,
  selectedCategoryIds,
}: {
  dayKey: string;
  selectedCategoryIds: string[] | null;
}) {
  const { data, items } = useTracker();
  const entry = data.entries[dayKey] ?? { counts: {}, mood: null, note: "" };
  const mood = data.moods.find((m) => m.id === entry.mood);
  const dayTracker = items.filter((item) => entry.counts[item.id]);
  const visibleTracker = dayTracker.filter(
    (item) =>
      selectedCategoryIds === null ||
      selectedCategoryIds.includes(item.category.id),
  );

  return (
    <div className={styles.detailInnerContent}>
      {mood && (
        <div
          className={styles.detailMood}
          style={{ "--local-mood-color": mood.color } as CSSProperties}
        >
          {mood.icon} {mood.label}
        </div>
      )}
      <div className={styles.eventList}>
        {visibleTracker.length ? (
          visibleTracker.map((item) => (
            <span
              key={item.id}
              className={styles.eventListItem}
              style={{ "--item-color": item.color } as CSSProperties}
            >
              {item.icon} {item.name}{" "}
              <b className={styles.eventListCount}>× {entry.counts[item.id]}</b>
            </span>
          ))
        ) : (
          <p className={styles.eventListEmpty}>
            {dayTracker.length
              ? "Keine Tracker in den ausgewählten Kategorien an diesem Tag."
              : "Noch keine Einträge an diesem Tag."}
          </p>
        )}
      </div>
      {entry.note && <p className={styles.dayNote}>{entry.note}</p>}
    </div>
  );
}
