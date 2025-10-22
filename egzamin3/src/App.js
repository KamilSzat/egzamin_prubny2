import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
 
function App() {
 const owoce = 
  [
{
    "id":1,
    "typ":"gruszka",
    "odmiana":"pospolita",
    img:"img/Pospolita.jpeg",
    "opis":"Najczęściej występująca gruszka w Polsce",
    "sztuk":21, 
    "cena":7.55
},
{
    "id":2,
    "typ":"gruszka",
    "odmiana":"Radana",
    img:"img/Radaba.jpg",
    "opis":"odmiana uprawna (kultywar) gruszy należąca do grupy grusz zachodnich otrzymanych w Czechach",
    "sztuk":12,
    "cena":6.50},
{
    "id":3,
    "typ":"gruszka",
    "odmiana":"Concorde",
    img:"img/Concorde.jpg",
    "opis":"Duże o kształcie butelkowatym, wydłużone. Zbliżone wyglądem do owoców Konferencji, lecz bardziej pękate",
    "sztuk":11,
    "cena":4.50},
{
    "id":4,
    "typ":"jabłko",
    "odmiana":"Antonówka",
    img:"img/Antonowka.jpg",
    "opis":"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne",
    "sztuk":12,
    "cena":4.50},
{
    "id":5,
    "typ":"jabłko",
    "odmiana":"Gala",
    img:"img/Gala.jpg",
    "opis":"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne",
    "sztuk":8,
    "cena":6.33},
{
    "id":6,
    "typ":"jabłko",
    "odmiana":"Jonagold",
    img:"img/Jonagoldjpg",
    "opis":"Duże lub bardzo duże, stożkowato-kuliste, czasem nieregularne, przy kielichu lekko żebrowane",
    "sztuk":21,
    "cena":3.56},
{
    "id":7,
    "typ":"jabłko",
    "odmiana":"Ligol",
    img:"img/Ligoljpg",
    "opis":"Duże lub bardzo duże kształtu kulisto-stożkowatego",
    "sztuk":11,
    "cena":4.32},
{
    "id":8,
    "typ":"śliwka",
    "odmiana":"Domowa",
    img:"img/Domowa.jpg",
    "opis":"odmiany o pestkach łatwo odchodzących od miąższu owocu",
    "sztuk":21,
    "cena":7.49},
{
    "id":9,
    "typ":"śliwka",
    "odmiana":"Kalifornijska",
    img:"img/Kalifornijska.jpg",
    "opis":"Granatowe, wydłużone, przy szypułce zwężone, czasem elipsoidalne lub jajowate, miąższ zwięzły, aromatyczny, winnosłodki, dobrze odchodzi od pestki",
    "sztuk":13,
    "cena":9.43}
]
  const [koszyk, setKoszyk] = useState({});
 
  function dodaj(id) {
    setKoszyk(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }
 
  function pokazKoszyk() {
    const produkty = Object.entries(koszyk).map(([id, sztuk]) => {
      const owoc = owoce.find(o => o.id === Number(id));
      return `${owoc.typ} ${owoc.odmiana} x${sztuk}`;
    });
    return produkty.join(", ");
  }
 
  return (
    <div className="container mt-4 text-center">
      <h2>Sklep z owocami</h2>
 
      <div className="row justify-content-center">
        {owoce.map(o => (
          <div key={o.id} className="col-md-3 m-2 card p-2 shadow-sm">
            <img src={o.img} alt={o.typ} className="card-img-top" style={{ height: "150px", objectFit: "cover" }} />
            <h5>{o.typ} {o.odmiana}</h5>
            <p>Cena: {o.cena} zł</p>
            <button className="btn btn-success" onClick={() => dodaj(o.id)}>
              Dodaj do koszyka
            </button>
          </div>
        ))}
      </div>
 
      <div className="mt-4 p-3 border rounded bg-light">
        <h5>Koszyk:</h5>
        {Object.keys(koszyk).length === 0 ? (
          <p>Brak produktów</p>
        ) : (
          <p>{pokazKoszyk()}</p>
        )}
      </div>
    </div>
  );
}
 
export default App;