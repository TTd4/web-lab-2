"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="empty">
      <p>Не удалось загрузить данные. Проверьте соединение.</p>
      <button className="secondary" onClick={reset}>
        Повторить
      </button>
    </div>
  );
}
