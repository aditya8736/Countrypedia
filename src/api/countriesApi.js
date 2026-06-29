const API_URL = "https://api.restcountries.com/countries/v5";

const API_KEY = "rc_live_ec7003aa0396448aace1383235ff4e5c";

export async function fetchCountries(limit = 100, offset = 0) {
  const response = await fetch(
    `${API_URL}/countries/v5?limit=${limit}&offset=${offset}`,
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch countries");
  }

  return response.json();
}

export async function searchCountry(name) {
  const response = await fetch(
    `${API_URL}/countries/v5?q=${encodeURIComponent(name)}`,
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Country not found");
  }

  return response.json();
}