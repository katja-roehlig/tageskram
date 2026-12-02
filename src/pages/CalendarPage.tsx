import { useEffect, useState } from "react";

import { useTracker } from "../app/TrackerProvider";
import {
  formatDate,
  fromKey,
  keyOf,
  getCalendarDays,
  getTimePeriodTitle,
} from "../utils/date";

import { MonthView } from "../components/ui/MonthView";
import { WeekView } from "../components/ui/WeekView";
import { CategoryFilter } from "../components/ui/CategoryFilter";
import { DayDetails } from "../components/ui/DayDetails";

import styles from "./CalendarPage.module.css";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

type View = "week" | "month";

export function CalendarPage({ selected }: { selected: string }) {
  const { data, items } = useTracker();
  const [month, setMonth] = useState(selected);
  const [view, setView] = useState<View>("month");
  const [detailDay, setDetailDay] = useState(selected);
  const [detailDays, setDetailDays] = useState<string[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<
    string[] | null
  >(null);

  useEffect(() => {
    setDetailDay(selected);
  }, [selected]);

  useEffect(() => {
    if (view === "week") {
      setDetailDay(selected);
      setDetailDays([selected]);
    }
  }, [view, selected]);

  // Berechnet die Tage für Monat oder Woche
  const days = getCalendarDays(month, view);

  const move = (amount: number) => {
    const date = fromKey(month);
    if (view === "month") date.setMonth(date.getMonth() + amount);
    else date.setDate(date.getDate() + amount * 7);
    setMonth(keyOf(date));
  };

  const getMood = (dayKey: string) => {
    const entry = data.entries[dayKey];
    return data.moods.find((m) => m.id === entry?.mood);
  };

  const getEvents = (dayKey: string) => {
    const entry = data.entries[dayKey];
    return items.filter((item) => entry?.counts[item.id]);
  };

  const timePeriodTitle = getTimePeriodTitle(days, month, view);

  return (
    <div className={styles.calendarContainer}>
      <header className={styles.calendarHeader}>
        <div>
          <p className={styles.eyebrow}>Rückblick</p>
          <h2 className={styles.calendarTitle}>Kalender</h2>
        </div>
        <div className={styles.switch}>
          <button
            className={`${styles.switchButton} ${view === "week" ? styles.selected : ""}`}
            onClick={() => setView("week")}
          >
            Woche
          </button>
          <button
            className={`${styles.switchButton} ${view === "month" ? styles.selected : ""}`}
            onClick={() => setView("month")}
          >
            Monat
          </button>
        </div>
      </header>

      {/* BLÄTTER-STEUERUNG */}
      <div className={styles.monthControl}>
        <button className={styles.monthButton} onClick={() => move(-1)}>
          <ArrowLeftIcon size={22} />
        </button>
        <h3 className={styles.monthTitle}>{timePeriodTitle}</h3>
        <button className={styles.monthButton} onClick={() => move(1)}>
          <ArrowRightIcon size={22} />
        </button>
      </div>

      <CategoryFilter
        categories={data.categories}
        selectedCategoryIds={selectedCategoryIds}
        onChange={setSelectedCategoryIds}
      />

      {/* DIE WEICHE FÜR DIE ANSICHTEN */}
      {view === "month" ? (
        <MonthView
          days={days}
          detailDay={detailDay}
          setDetailDay={setDetailDay}
          dayMood={getMood}
          dayEvents={getEvents}
        />
      ) : (
        <WeekView
          days={days}
          detailDays={detailDays}
          setDetailDays={setDetailDays}
          selectedCategoryIds={selectedCategoryIds}
          dayMood={getMood}
        />
      )}

      {/* Details Block (Nur noch im Monat sichtbar) */}
      {view === "month" && (
        <section className={styles.detail}>
          <div>
            <p className={styles.eyebrow}>Details</p>
            <h3 className={styles.detailTitle}>{formatDate(detailDay)}</h3>
          </div>
          <DayDetails
            dayKey={detailDay}
            selectedCategoryIds={selectedCategoryIds}
          />
        </section>
      )}
    </div>
  );
}
