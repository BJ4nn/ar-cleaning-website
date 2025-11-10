"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

import Header from "@/src/components/layout/Header";
import SiteFooter from "@/src/components/layout/SiteFooter";
import { useCartContext } from "@/src/context/CartContext";

const CalendarView = dynamic(() => import("./ReservationCalendar"), {
  ssr: false,
  loading: () => <div className="page-fallback">Načítavam kalendár…</div>,
});

export default function ReservationContent() {
  const router = useRouter();
  const { formatCartForNotes, setSelectedDelivery, closeCart } = useCartContext();

  const handleBack = useCallback(() => {
    setSelectedDelivery("");
    closeCart();
    router.push("/");
  }, [closeCart, router, setSelectedDelivery]);

  return (
    <div className="reservation-page">
      <Header />
      <main className="reservation-content">
        <CalendarView formatCartForNotes={formatCartForNotes} onBack={handleBack} />
      </main>
      <SiteFooter />
    </div>
  );
}
