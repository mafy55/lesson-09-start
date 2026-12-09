import { Link } from "react-router";

function RegionList({ regions }) {
  return (
    <ul className="region-list">
      {regions.map((region) => (
        <li key={region.code} className="card">
          <h2>{region.name}</h2>
          <p className="card-text">エリアコード {region.code}</p>
          <div className="card-action">
            <Link to={`/weather/${region.code}`}>天気予報を見る</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default RegionList;
