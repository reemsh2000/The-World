# The World!

An Angular app for exploring every country in the world: browse, search, filter by region, and open a details page for each country.

**Live demo:** [reemsh2000.github.io/The-World](https://reemsh2000.github.io/The-World/)

## Features

- Browse all countries as cards with flag, population, region, and capital
- Search for a country by name
- Filter countries by region
- Country details page with a Google Maps link
- Border countries carousel, so you can jump to neighbouring countries
- Dark mode toggle
- Not-found page for unknown routes

## User stories

- As a user, I can see all the countries of the world and information about them.
- As a user, I can filter the countries by region.
- As a user, I can search for a specific country and open its location on the map.
- As a user, I can find the border countries of a specific country.

## Tech stack

Angular 13 · TypeScript · RxJS · PrimeNG · PrimeIcons · GitHub Pages (GitHub Actions)

## Run locally

```bash
git clone https://github.com/reemsh2000/The-World.git
cd The-World
npm install
npm start
```

## Data

Country data ships with the app in `src/assets/countries.json`, so it works without an external API. It was built from open datasets:

- Countries, capitals, regions, and borders: [mledoze/countries](https://github.com/mledoze/countries) (ODbL)
- Population: World Bank, via [datasets/population](https://github.com/datasets/population)
- Time zones: [countries-and-timezones](https://github.com/manuelmhtr/countries-and-timezones)
- First day of the week: [Unicode CLDR](https://github.com/unicode-org/cldr-json)
- Flags: [flagcdn.com](https://flagcdn.com)

---

By [Reem Shamia](https://www.linkedin.com/in/reem-shamia/)
