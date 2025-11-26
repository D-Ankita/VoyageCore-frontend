import { Location } from '@/types';

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export function getGoogleMapsUrl(location: Location): string {
  const { lat, lng, name } = location;
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${location.placeId || ''}`;
}

export function getDirectionsUrl(origin: Location, destination: Location): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}`;
}

export function getStaticMapUrl(
  locations: Location[],
  width: number = 600,
  height: number = 400
): string {
  if (!GOOGLE_MAPS_API_KEY) {
    return '';
  }

  const markers = locations
    .map((loc, idx) => `markers=color:red%7Clabel:${idx + 1}%7C${loc.lat},${loc.lng}`)
    .join('&');

  return `https://maps.googleapis.com/maps/api/staticmap?${markers}&size=${width}x${height}&key=${GOOGLE_MAPS_API_KEY}`;
}

export function getEmbedMapUrl(location: Location): string {
  if (!GOOGLE_MAPS_API_KEY) {
    return '';
  }

  return `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=${location.lat},${location.lng}&zoom=14`;
}

export async function geocodeAddress(address: string): Promise<Location | null> {
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('Google Maps API key not configured');
    return null;
  }

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        address
      )}&key=${GOOGLE_MAPS_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Geocoding request failed');
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return {
        name: result.formatted_address,
        address: result.formatted_address,
        lat: result.geometry.location.lat,
        lng: result.geometry.location.lng,
        placeId: result.place_id,
      };
    }

    return null;
  } catch (error) {
    console.error('Geocoding failed:', error);
    return null;
  }
}

export function calculateDistance(loc1: Location, loc2: Location): number {
  // Haversine formula to calculate distance in kilometers
  const R = 6371; // Earth's radius in km
  const dLat = toRad(loc2.lat - loc1.lat);
  const dLon = toRad(loc2.lng - loc1.lng);
  const lat1 = toRad(loc1.lat);
  const lat2 = toRad(loc2.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

