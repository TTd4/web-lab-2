export default function Loading() {
  return (
    <div role="status">
      Загружаем публикации…
      <div className="post-grid">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton" />
        ))}
      </div>
    </div>
  );
}
