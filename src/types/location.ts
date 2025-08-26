export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
  speed?: number;
  heading?: number;
}

export interface LocationPermissions {
  location: boolean;
  backgroundLocation: boolean;
}
