import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="detail-page">
        <section className="not-found">
          <strong>404</strong>
          <h1>Diese Seite gibt es nicht.</h1>
          <Link to="/">Zurück zu den Übungen</Link>
        </section>
      </main>
    </>
  );
}
