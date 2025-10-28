// import { useEffect, useState } from "react";

// export default function App() {
//   const [query, setQuery] = useState("");
//   const [countries, setCountries] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [openId, setOpenId] = useState(null);

//   useEffect(() => {
//     if (query.trim().length < 2) {
//       setCountries([]);
//       setError("");
//       return;
//     }

//     const controller = new AbortController();

//     async function run() {
//       try {
//         setLoading(true);
//         setError("");
//         const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(
//           query.trim()
//         )}?fields=name,flags,capital,region,population`;
//         const res = await fetch(url, { signal: controller.signal });

//         if (!res.ok) {
//           if (res.status === 404) {
//             setCountries([]);
//             setError("");
//           } else {
//             throw new Error("Network error");
//           }
//         } else {
//           const data = await res.json();
//           setCountries(Array.isArray(data) ? data : []);
//         }
//       } catch (e) {
//         if (e.name !== "AbortError") setError("Failed to load.");
//       } finally {
//         setLoading(false);
//       }
//     }

//     run();
//     return () => controller.abort();
//   }, [query]);

//   return (
//     <div className="wrap">
//       <h1>Country Flags</h1>

//       <input
//         className="search"
//         placeholder="Search a country (e.g. ind, united, bra)"
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//       />

//       {loading && <p className="muted">Loading…</p>}
//       {error && <p className="error">{error}</p>}
//       {!loading && !error && query.trim().length >= 2 && countries.length === 0 && (
//         <p className="muted">No results.</p>
//       )}

//       <div className="grid">
//         {countries.map((c) => (
//           <div key={c.name.common} className="card">
//             <img
//               src={c.flags.svg || c.flags.png}
//               alt={`${c.name.common} flag`}
//               loading="lazy"
//             />
//             <div className="info">
//               <h3>{c.name.common}</h3>
//               <p className="muted">
//                 {c.region} {c.capital?.[0] ? `• ${c.capital[0]}` : ""}
//               </p>
//               <p className="muted">
//                 Population:{" "}
//                 {new Intl.NumberFormat().format(c.population ?? 0)}
//               </p>
//                { }
//               <button
//                   className="learn-more"
//                   onClick={() => setOpenId(isOpen ? null : id)}
//                   aria-expanded={isOpen}
//                 >
//                   {isOpen ? "Hide" : "Learn More"}
//                 </button>

//                 {isOpen && (
//                   <div className="more-box">
//                     <p><strong>Official:</strong> {c.name.official}</p>
//                     <p><strong>Languages:</strong> {languages}</p>
//                     {c.maps?.googleMaps && (
//                       <p>
//                         <strong>Map:</strong>{" "}
//                         <a href={c.maps.googleMaps} target="_blank" rel="noreferrer">
//                           Open in Google Maps
//                         </a>
//                       </p>
//                     )}
//                   </div>
//                 )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null); // which card is expanded

  useEffect(() => {
    if (query.trim().length < 2) {
      setCountries([]);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function fetchCountries() {
      try {
        setLoading(true);
        setError("");
        const url =
          `https://restcountries.com/v3.1/name/` +
          `${encodeURIComponent(query.trim())}` +
          `?fields=name,flags,capital,region,population,languages,cca3,maps`;

        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) {
          if (res.status === 404) {
            setCountries([]);
            setError("");
          } else throw new Error("Network error");
        } else {
          const data = await res.json();
          setCountries(Array.isArray(data) ? data : []);
        }
      } catch (e) {
        if (e.name !== "AbortError") setError("Failed to load countries.");
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
    return () => controller.abort();
  }, [query]);

  return (
    <div className="wrap">
      <h1>Country Flags</h1>

      <input
        className="search"
        placeholder="Search a country (e.g. ind, united, bra)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p className="muted">Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && query.trim().length >= 2 && countries.length === 0 && (
        <p className="muted">No results found.</p>
      )}

      <div className="grid">
        {countries.map((c) => {
          const id = c.cca3 || c.name.common;
          const isOpen = openId === id;
          const languages = c.languages ? Object.values(c.languages).join(", ") : "—";

          return (
            <div key={id} className="card">
              <img
                src={c.flags.svg || c.flags.png}
                alt={`${c.name.common} flag`}
                loading="lazy"
              />
              <div className="info">
                <h3>{c.name.common}</h3>
                <p className="muted">
                  {c.region} {c.capital?.[0] ? `• ${c.capital[0]}` : ""}
                </p>
                <p className="muted">
                  Population: {new Intl.NumberFormat().format(c.population ?? 0)}
                </p>

                {/* Learn More button toggles extra info */}
                <button
                  className="learn-more"
                  onClick={() => setOpenId(isOpen ? null : id)}
                  aria-expanded={isOpen}
                >
                  {isOpen ? "Hide" : "Learn More"}
                </button>

                {isOpen && (
                  <div className="more-box">
                    <p><strong>Official:</strong> {c.name.official}</p>
                    <p><strong>Languages:</strong> {languages}</p>
                    {c.maps?.googleMaps && (
                      <p>
                        <strong>Map:</strong>{" "}
                        <a href={c.maps.googleMaps} target="_blank" rel="noreferrer">
                          Open in Google Maps ↗
                        </a>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
