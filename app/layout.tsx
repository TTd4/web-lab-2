import Link from "next/link";
import "./global.css";
export const metadata = { title: "Публикации" };
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <div className="app-shell">
          <header className="topbar">
            <Link className="brand" href="/">
              Публикации
            </Link>
            <Link className="primary" href="/new">
              Написать
            </Link>
          </header>
          <main className="feed">{children}</main>
          <footer>После перезагрузки страницы изменения пропадут.</footer>
        </div>
      </body>
    </html>
  );
}
