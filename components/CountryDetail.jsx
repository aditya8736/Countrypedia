// import React, { useEffect, useState } from 'react'
// import './CountryDetail.css'
// import { Link, useLocation, useParams } from 'react-router-dom'
// import { useTheme } from '../hooks/useTheme'
// import CountryDetailShimmer from './CountryDetailShimmer'

// export default function CountryDetail() {
//   const [isDark] = useTheme()
//   const params = useParams()
//   const { state } = useLocation()
//   const countryName = params.country

//   const [countryData, setCountryData] = useState(null)
//   const [notFound, setNotFound] = useState(false)

//   function updateCountryData(data) {
//     setCountryData({
//       name: data.name.common || data.name,
//       nativeName: Object.values(data.name.nativeName || {})[0]?.common,
//       population: data.population,
//       region: data.region,
//       subregion: data.subregion,
//       capital: data.capital,
//       flag: data.flags.svg,
//       tld: data.tld,
//       languages: Object.values(data.languages || {}).join(', '),
//       currencies: Object.values(data.currencies || {})
//         .map((currency) => currency.name)
//         .join(', '),
//       borders: [],
//     })

//     if (!data.borders) {
//       data.borders = []
//     }

//     Promise.all(
//       data.borders.map((border) => {
//         return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
//           .then((res) => res.json())
//           .then(([borderCountry]) => borderCountry.name.common)
//       })
//     ).then((borders) => {
//       setTimeout(() =>
//         setCountryData((prevState) => ({ ...prevState, borders }))
//       )
//     })
//   }

//   useEffect(() => {
//     if (state) {
//       updateCountryData(state)
//       return
//     }

//     fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
//       .then((res) => res.json())
//       .then(([data]) => {
//         updateCountryData(data)
//       })
//       .catch((err) => {
//         console.log(err)
//         setNotFound(true)
//       })
//   }, [countryName])

//   if (notFound) {
//     return <div>Country Not Found</div>
//   }

//   return (
//     <main className={`${isDark ? 'dark' : ''}`}>
//       <div className="country-details-container">
//         <span className="back-button" onClick={() => history.back()}>
//           <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
//         </span>
//         {countryData === null ? (
//           <CountryDetailShimmer />
//         ) : (
//           <div className="country-details">
//             <img src={countryData.flag} alt={`${countryData.name} flag`} />
//             <div className="details-text-container">
//               <h1>{countryData.name}</h1>
//               <div className="details-text">
//                 <p>
//                   <b>
//                     Native Name: {countryData.nativeName || countryData.name}
//                   </b>
//                   <span className="native-name"></span>
//                 </p>
//                 <p>
//                   <b>
//                     Population: {countryData.population.toLocaleString('en-IN')}
//                   </b>
//                   <span className="population"></span>
//                 </p>
//                 <p>
//                   <b>Region: {countryData.region}</b>
//                   <span className="region"></span>
//                 </p>
//                 <p>
//                   <b>Sub Region: {countryData.subregion}</b>
//                   <span className="sub-region"></span>
//                 </p>
//                 <p>
//                   <b>Capital: {countryData.capital?.join(', ')}</b>
//                   <span className="capital"></span>
//                 </p>
//                 <p>
//                   <b>Top Level Domain: {countryData.tld}</b>
//                   <span className="top-level-domain"></span>
//                 </p>
//                 <p>
//                   <b>Currencies: {countryData.currencies}</b>
//                   <span className="currencies"></span>
//                 </p>
//                 <p>
//                   <b>Languages: {countryData.languages}</b>
//                   <span className="languages"></span>
//                 </p>
//               </div>
//               {countryData.borders.length !== 0 && (
//                 <div className="border-countries">
//                   <b>Border Countries: </b>&nbsp;
//                   {countryData.borders.map((border) => (
//                     <Link key={border} to={`/${border}`}>
//                       {border}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </main>
//   )
// }




// ************


import React, { useEffect, useState } from "react";
import "./CountryDetail.css";
import { Link, useLocation, useParams } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import CountryDetailShimmer from "./CountryDetailShimmer";

export default function CountryDetail() {
  const [isDark] = useTheme();
  const { country } = useParams();
  const { state } = useLocation();

  const [countryData, setCountryData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  function updateCountryData(data) {
    setCountryData({
      name: data.names.common,
      nativeName:
        Object.values(data.names.native || {})[0]?.common,
      population: data.population,
      region: data.region,
      subregion: data.subregion,
      capital: data.capitals?.map((c) => c.name) || [],
      flag: data.flag.url_svg,
      tld: data.tlds?.join(", ") || "",
      languages:
        data.languages?.map((lang) => lang.name).join(", ") || "",
      currencies:
        data.currencies
          ?.map((currency) => currency.name)
          .join(", ") || "",
      borders: data.borders || [],
    });
  }

  useEffect(() => {
    if (state) {
      updateCountryData(state);
      return;
    }

    fetch(
      `https://api.restcountries.com/countries/v5/names.common/${country}`,
      {
        headers: {
          Authorization:
            "Bearer rc_live_ec7003aa0396448aace1383235ff4e5c",
        },
      }
    )
      .then((res) => res.json())
      .then((response) => {
        if (!response.data.objects.length) {
          setNotFound(true);
          return;
        }

        updateCountryData(response.data.objects[0]);
      })
      .catch((err) => {
        console.error(err);
        setNotFound(true);
      });
  }, [country]);

  if (notFound) {
    return <div>Country Not Found</div>;
  }

  return (
    <main className={isDark ? "dark" : ""}>
      <div className="country-details-container">
        <span
          className="back-button"
          onClick={() => history.back()}
        >
          <i className="fa-solid fa-arrow-left"></i>
          &nbsp; Back
        </span>

        {countryData === null ? (
          <CountryDetailShimmer />
        ) : (<div className="country-details">
          <img
            src={countryData.flag}
            alt={`${countryData.name} flag`}
          />

          <div className="details-text-container">
            <h1>{countryData.name}</h1>

            <div className="details-text">
              <p>
                <b>Native Name: </b>
                {countryData.nativeName || countryData.name}
              </p>

              <p>
                <b>Population: </b>
                {countryData.population.toLocaleString("en-IN")}
              </p>

              <p>
                <b>Region: </b>
                {countryData.region}
              </p>

              <p>
                <b>Sub Region: </b>
                {countryData.subregion}
              </p>

              <p>
                <b>Capital: </b>
                {countryData.capital.join(", ")}
              </p>

              <p>
                <b>Top Level Domain: </b>
                {countryData.tld}
              </p>

              <p>
                <b>Currencies: </b>
                {countryData.currencies}
              </p>

              <p>
                <b>Languages: </b>
                {countryData.languages}
              </p>
            </div>

            {countryData.borders.length > 0 && (
              <div className="border-countries">
                <b>Border Countries: </b>

                {countryData.borders.map((border) => (
                  <span
                    key={border}
                    className="border-country"
                    style={{
                      display: "inline-block",
                      margin: "4px",
                      padding: "4px 10px",
                      boxShadow: "0 0 5px rgba(0,0,0,.2)",
                      borderRadius: "4px",
                    }}
                  >
                    {border}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </main>
  );
}