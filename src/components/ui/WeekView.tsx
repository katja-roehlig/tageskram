import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";
import { fromKey } from "../../utils/date";
import { DayDetails } from "./DayDetails";
import styles from "./WeekView.module.css";

interface WeekViewProps {
  days: Array<{ key: string }>;
  detailDays: string[];
  setDetailDays: (keys: string[]) => void;
  selectedCategoryIds: string[] | null;
  dayMood: (key: string) => any;
}

export function WeekView({
  days,
  detailDays = [],
  setDetailDays,
  selectedCategoryIds,
  dayMood,
}: WeekViewProps) {
  return (
    <div className={styles.weekCalendar}>
      {days.map((day) => {
        const isAccordionOpen = detailDays.includes(day.key);
        const mood = dayMood(day.key);

        return (
          <div
            key={day.key}
            className={`${styles.weekDay} ${isAccordionOpen ? styles.daySelected : ""}`}
          >
            <div
              className={styles.weekDayHeaderRow}
              onClick={() => {
                if (!isAccordionOpen) {
                  setDetailDays([...detailDays, day.key]);
                } else {
                  setDetailDays(detailDays.filter((key) => key !== day.key));
                }
              }}
            >
              <span className={styles.weekDayLabel}>
                <span className={styles.weekDayNumber}>
                  {fromKey(day.key).getDate()}
                </span>

                <span className={styles.weekDayName}>
                  {fromKey(day.key).toLocaleDateString("de-DE", {
                    weekday: "long",
                  })}
                </span>
              </span>

              <span className={styles.weekDayCenterMood}>
                {mood && <span className={styles.dayMood}>{mood.icon}</span>}
              </span>
              <span className={styles.weekDayArrowWrapper}>
                {isAccordionOpen ? (
                  <CaretUpIcon size={20} />
                ) : (
                  <CaretDownIcon size={20} />
                )}
              </span>
            </div>

            {/*  ausklappbarer Inhalt */}
            <div
              className={`${styles.accordionContent} ${isAccordionOpen ? styles.contentOpen : ""}`}
            >
              <DayDetails
                dayKey={day.key}
                selectedCategoryIds={selectedCategoryIds}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
