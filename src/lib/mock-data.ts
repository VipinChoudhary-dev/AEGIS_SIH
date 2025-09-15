export type Incident = {
  id: string;
  position: google.maps.LatLngLiteral;
  type: string;
  description: string;
  time: string;
  weight: number;
};

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "incident-1",
    position: { lat: 34.0522, lng: -118.2437 },
    type: "Theft",
    description: "Phone snatched from a pedestrian.",
    time: "2 hours ago",
    weight: 10,
  },
  {
    id: "incident-2",
    position: { lat: 34.055, lng: -118.245 },
    type: "Assault",
    description: "A physical altercation was reported.",
    time: "1 day ago",
    weight: 20,
  },
  {
    id: "incident-3",
    position: { lat: 34.05, lng: -118.24 },
    type: "Suspicious Activity",
    description: "Reports of an individual loitering.",
    time: "30 minutes ago",
    weight: 5,
  },
  {
    id: "incident-4",
    position: { lat: 34.053, lng: -118.241 },
    type: "Vandalism",
    description: "Graffiti reported on a public building.",
    time: "5 hours ago",
    weight: 2,
  },
    {
    id: "incident-5",
    position: { lat: 34.051, lng: -118.248 },
    type: "Theft",
    description: "Car break-in reported.",
    time: "8 hours ago",
    weight: 15,
  },
  {
    id: "incident-6",
    position: { lat: 34.056, lng: -118.242 },
    type: "Assault",
    description: "Minor scuffle between two individuals.",
    time: "3 days ago",
    weight: 18,
  },
];

// Define a polygon for the "red heat zone"
export const DANGER_ZONE_POLYGON: google.maps.LatLngLiteral[] = [
  { lat: 34.049, lng: -118.250 },
  { lat: 34.058, lng: -118.248 },
  { lat: 34.058, lng: -118.239 },
  { lat: 34.049, lng: -118.241 },
];
