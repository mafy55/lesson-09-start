import regions from "../data/regions.json";
import RegionList from "../components/RegionList";

function HomePage() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="brand">TENKI VIEWER</p>
        <h1>地域を選んでください</h1>
        <p className="lead">気象庁の天気予報を見る教材アプリです。</p>
      </header>

      <RegionList regions={regions} />
    </main>
  );
}

export default HomePage;
