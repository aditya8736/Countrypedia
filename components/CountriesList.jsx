import React, { useEffect, useState } from "react";
import CountryCard from "./CountryCard";
import CountriesListShimmer from "./CountriesListShimmer";
import OldCountriesData from "../OldCountriesData";


export default function CountriesList({ query }) {
  const [countriesData, setCountriesData] = useState([]);

  useEffect(() => {
    async function fetchAllCountries() {
      try {
        let allCountries = [];
        let offset = 0;
        let hasMore = true;

        while (hasMore) {
          const res = await fetch(
            `https://api.restcountries.com/countries/v5?limit=100&offset=${offset}`,
            {
              headers: {
                Authorization: "Bearer rc_live_b9a49f1935c64daa9219a785412dc834",
              },
            }
          );

          const response = await res.json();

          allCountries = [...allCountries, ...response.data.objects];

          hasMore = response.data.meta.more;
          offset += response.data.meta.limit;
        }

        setCountriesData(allCountries);
      } catch (err) {
        console.error(err);
      }
    }

    fetchAllCountries();
  }, []);

  // useEffect(() => {
  //   fetch("https://api.restcountries.com/countries/v5?names.common=india", {
  //     headers: {
  //       Authorization: "Bearer rc_live_ec7003aa0396448aace1383235ff4e5c", // Replace with your real API key
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((response) => {
  //       console.log("Meta:", response.data.meta);
  //       console.log("Objects Length:", response.data.objects.length);
  //       console.log("First Country:", response.data.objects[0].names.common);
  //     })
  //     .catch((err) => console.error(err));
  // }, []);

  if (!countriesData.length) {
    return <CountriesListShimmer />;
  }

  const filteredAndSortedCountries = countriesData
    .filter(
      (country) =>
        country.names.common.toLowerCase().includes(query.toLowerCase()) ||
        country.region.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) =>
      a.names.common.localeCompare(b.names.common)
    );

  return (
    <div className="countries-container">
      {filteredAndSortedCountries.map((country) => (
        <CountryCard
          key={country.uuid}
          name={country.names.common}
          flag={country.flag.url_svg}
          population={country.population}
          region={country.region}
          capital={country.capitals?.[0]?.name}
          data={country}
        />
      ))}
    </div>
  );
}