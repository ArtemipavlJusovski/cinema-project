"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function ConfirmPage() {
  return (
    <Suspense fallback={<div className="p-8">Загрузка заказа...</div>}>
      <ConfirmContent />
    </Suspense>
  );
}

function ConfirmContent() {
  const params = useSearchParams();
  const router = useRouter();

  const movie = params.get("movie");
  const date = params.get("date");
  const time = params.get("time");
  const seats = params.get("seats");
  const total = params.get("total");
  const method = params.get("method");

  function confirmDemoOrder() {
    if (!movie || !date || !time || !seats || !total || !method) return;

    // Идентификатор демонстрации, не реальная транзакция или сохранённая бронь.
    const sessionId = `DEMO-${Date.now()}`;
    const query = new URLSearchParams({ movie, date, time, seats, total, method, session: sessionId });
    router.push(`/order/success?${query.toString()}`);
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-8">
      <div className="bg-zinc-900 p-8 rounded-2xl max-w-lg w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Подтверждение заказа
        </h1>

        <p className="text-lg mb-2">
          <b>Фильм:</b> {movie}
        </p>
        <p className="text-lg mb-2">
          <b>Дата:</b> {date}
        </p>
        <p className="text-lg mb-2">
          <b>Время:</b> {time}
        </p>
        <p className="text-lg mb-2">
          <b>Места:</b> {seats}
        </p>
        <p className="text-lg mb-2">
          <b>Цена:</b> {total} €
        </p>
        <p className="text-lg mb-6">
          <b>Оплата:</b> {method}
        </p>

        <p className="mt-6 text-sm text-yellow-300">Демо-режим: оплата не списывается, места не бронируются в базе данных.</p>
        <button
          disabled={!movie || !date || !time || !seats || !total || !method}
          onClick={confirmDemoOrder}
          className="mt-4 w-full py-4 bg-green-600 hover:bg-green-700 rounded-xl text-xl"
        >
          Подтвердить демо-заказ →
        </button>
      </div>
    </div>
  );
}
