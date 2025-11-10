"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

import { logoImg } from "@/src/data/services";

type ReservationCalendarProps = {
  formatCartForNotes: () => string;
  onBack: () => void;
};

export default function ReservationCalendar({ formatCartForNotes, onBack }: ReservationCalendarProps) {
  useEffect(() => {
    let mounted = true;

    (async function loadCalendar() {
      const cal = await getCalApi({ namespace: "tepovanie" });
      if (mounted) {
        cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <img src={logoImg} alt="AR Cleaning" className="logo" />
        <h2>Rezervácia termínu</h2>
        <button onClick={onBack} className="back-btn" type="button">
          ← Späť na výber služieb
        </button>
      </div>

      <div id="calendar-section" className="calendar-container">
        <Cal
          namespace="tepovanie"
          calLink={`ar-cleaning-11/tepovanie?notes=${encodeURIComponent(formatCartForNotes())}`}
          style={{
            width: "100%",
            height: "100%",
            minHeight: "450px",
            border: "none",
            borderRadius: "12px",
          }}
          config={{
            layout: "month_view",
            theme: "light",
          }}
        />
      </div>
    </div>
  );
}
