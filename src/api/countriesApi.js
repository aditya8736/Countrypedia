const API_URL = "https://api.restcountries.com/countries/v5";

const API_KEY = "rc_live_b9a49f1935c64daa9219a785412dc834";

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