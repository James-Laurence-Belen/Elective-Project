// Built-in places, used instead of Google Maps Platform.
//
// The pages were written for the Google Maps JavaScript API. This file provides the few calls
// they make (address lookup, suggestions, pictures, location picker) from the list below, so
// the site needs no API key and sends nothing to Google.
//
// To use the real Google Maps again, set both NEXT_PUBLIC_USE_GOOGLE_MAPS=true and
// NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.

type Place = { address: string; lat: number; lng: number }
type LatLng = { lat: number; lng: number }

// Coordinates are approximate (venue or city level).
const places: Place[] = (
  [
    ['Malolos Sports and Convention Center, Malolos, Bulacan', 14.853, 120.816],
    ['BulSU Main Campus, Malolos, Bulacan', 14.858, 120.814],
    ['Heritage District, Malolos, Bulacan', 14.843, 120.811],
    ['Town Plaza, Guiguinto, Bulacan', 14.833, 120.883],
    ['WalterMart, Baliwag, Bulacan', 14.955, 120.897],
    ['Municipal Gymnasium, Plaridel, Bulacan', 14.887, 120.857],
    ["Eugenio's Garden Resort, Plaridel, Bulacan", 14.887, 120.857],
    ['Barangay Hall Grounds, Hagonoy, Bulacan', 14.834, 120.732],
    ['The Pavilion, San Jose del Monte, Bulacan', 14.814, 121.045],
    ['Rizal Park, Manila, Metro Manila', 14.583, 120.979],
    ['Paco, Manila, Metro Manila', 14.579, 120.996],
    ['Quiapo, Manila, Metro Manila', 14.599, 120.984],
    ['SMX Convention Center, Pasay, Metro Manila', 14.532, 120.982],
    ['SM Megamall Megatrade Hall, Mandaluyong, Metro Manila', 14.585, 121.057],
    ['Capitol Commons, Pasig, Metro Manila', 14.575, 121.062],
    ['SM North EDSA, Quezon City, Metro Manila', 14.657, 121.03],
    ['Araneta Coliseum, Quezon City, Metro Manila', 14.621, 121.053],
    ['UP Diliman, Quezon City, Metro Manila', 14.654, 121.068],
    ['Alabang Town Center, Muntinlupa, Metro Manila', 14.423, 121.029],
    ['SM City Clark, Angeles City, Pampanga', 15.169, 120.58],
    ['MarQuee Mall, Angeles City, Pampanga', 15.163, 120.609],
    ['Enchanted Kingdom, Santa Rosa, Laguna', 14.281, 121.096],
    ['Nuvali, Santa Rosa, Laguna', 14.237, 121.057],
    ['SM City Batangas, Batangas City, Batangas', 13.756, 121.069],
    ['Provincial Capitol Grounds, Batangas City, Batangas', 13.765, 121.065],
    ['Taal Volcano, Batangas', 14.01, 120.998],
    ['Burnham Park, Baguio City, Benguet', 16.412, 120.593],
    ['SM City Baguio, Baguio City, Benguet', 16.409, 120.6],
    ['Camp John Hay, Baguio City, Benguet', 16.4, 120.617],
    ['Public Plaza, Vigan City, Ilocos Sur', 17.575, 120.387],
    ['SM City Naga, Naga City, Camarines Sur', 13.621, 123.19],
    ['Ayala Center Cebu, Cebu City, Cebu', 10.318, 123.905],
    ['SM Seaside City, Cebu City, Cebu', 10.282, 123.881],
    ['Waterfront Cebu City Hotel, Cebu City, Cebu', 10.326, 123.905],
    ['Iloilo Convention Center, Iloilo City, Iloilo', 10.714, 122.546],
    ['Festive Walk Iloilo, Iloilo City, Iloilo', 10.715, 122.546],
    ['Downtown Area, Dumaguete City, Negros Oriental', 9.307, 123.307],
    ['Robinsons Place Tacloban, Tacloban City, Leyte', 11.205, 124.99],
    ['Villareal, Samar', 11.567, 124.928],
    ['People’s Park, Davao City, Davao del Sur', 7.071, 125.608],
    ['Roxas Night Market, Davao City, Davao del Sur', 7.071, 125.612],
    ['Limketkai Center, Cagayan de Oro, Misamis Oriental', 8.483, 124.655],
    ['Centrio Mall, Cagayan de Oro, Misamis Oriental', 8.483, 124.648],
    ['KCC Mall, General Santos City, South Cotabato', 6.116, 125.171],
    ['People’s Plaza, Zamboanga City, Zamboanga del Sur', 6.905, 122.076],
  ] as [string, number, number][]
).map(([address, lat, lng]) => ({ address: `${address}, Philippines`, lat, lng }))

const simple = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9, ]/g, '').split(',').map((p) => p.trim()).filter(Boolean)

/** Exact venue first, then the same town or city. Null when we don't know the place. */
function findPlace(address: string): Place | null {
  const wanted = simple(address)
  const exact = places.find((p) => simple(p.address).join() === wanted.join())
  if (exact) return exact
  const venue = places.find((p) => wanted.includes(simple(p.address)[0]))
  if (venue) return venue
  // Second part of "Venue, City, Province, Philippines". Longer parts are tried as typed.
  return (
    places.find((p) => {
      const parts = simple(p.address)
      return parts.length >= 4 && wanted.includes(parts[1])
    }) ?? null
  )
}

function nearestPlace({ lat, lng }: LatLng): Place {
  const d = (p: Place) => Math.hypot(p.lat - lat, p.lng - lng)
  return places.reduce((best, p) => (d(p) < d(best) ? p : best))
}

/** A drawn landscape, always the same one for the same address. */
function pictureFor(address: string): string {
  let h = 7
  for (const c of address) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const sky = ['#87CEEB', '#F6C667', '#F4A58A', '#A9C8E8', '#C9B6E4'][h % 5]
  const hill = (y: number, color: string, n: number) =>
    `<path fill="${color}" d="M0 ${y + (n % 50)} Q225 ${y - 110 + (n % 70)} 450 ${y} T900 ${y - (n % 60)} V500 H0Z"/>`
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice">` +
        `<rect width="900" height="500" fill="${sky}"/><circle cx="${120 + (h % 660)}" cy="130" r="52" fill="#FFF6D6"/>` +
        `${hill(330, '#7FA650', h >>> 2)}${hill(390, '#4A7C23', h >>> 5)}${hill(450, '#2D5016', h >>> 8)}</svg>`,
    )
  )
}

const toResult = (address: string, { lat, lng }: LatLng) => ({
  formatted_address: address,
  geometry: { location: { lat: () => lat, lng: () => lng } },
  photos: [{ getUrl: () => pictureFor(address) }],
})

type Callback = (results: unknown[] | null, status: string) => void

class Geocoder {
  geocode(query: { address?: string; location?: LatLng }, done: Callback) {
    const place = query.location ? nearestPlace(query.location) : findPlace(query.address ?? '')
    queueMicrotask(() => (place ? done([toResult(place.address, place)], 'OK') : done(null, 'ZERO_RESULTS')))
  }
}

class PlacesService {
  textSearch({ query }: { query: string }, done: Callback) {
    const place = findPlace(query) ?? { lat: 0, lng: 0 }
    queueMicrotask(() => done([toResult(query, place)], 'OK'))
  }
}

class AutocompleteService {
  getPlacePredictions({ input }: { input: string }, done: (found: unknown[]) => void) {
    const text = input.trim().toLowerCase()
    done(
      places
        .filter((p) => p.address.toLowerCase().includes(text))
        .slice(0, 5)
        .map((p) => ({ description: p.address, place_id: p.address })),
    )
  }
}

/** The location picker: a list of the built-in places instead of a map. */
class PlaceList {
  private onPick: (event: unknown) => void = () => {}

  constructor(element: HTMLElement) {
    element.replaceChildren(
      ...places.map(({ address, lat, lng }) => {
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = address.replace(/, Philippines$/, '')
        button.className =
          'block w-full border-b border-light-brown px-3 py-2 text-left text-sm text-brown hover:bg-cream focus:bg-cream'
        button.onclick = () => this.onPick({ latLng: { lat: () => lat, lng: () => lng } })
        return button
      }),
    )
    element.style.overflowY = 'auto'
  }

  addListener(_event: string, listener: (event: unknown) => void) {
    this.onPick = listener
  }
}

class Marker {
  setPosition() {}
}

if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_USE_GOOGLE_MAPS !== 'true') {
  ;(window as unknown as { google: unknown }).google = {
    maps: {
      Geocoder,
      Map: PlaceList,
      Marker,
      places: { AutocompleteService, PlacesService, PlacesServiceStatus: { OK: 'OK' } },
    },
  }
}
