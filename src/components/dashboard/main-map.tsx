
"use client";

import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
} from "@vis.gl/react-google-maps";
import { useEffect, useState } from "react";
import { DANGER_ZONE_POLYGON, MOCK_INCIDENTS } from "@/lib/mock-data";

// Since we cannot use hooks directly in the map component, we create sub-components
function HeatmapLayer() {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    // Create the heatmap layer
    const heatmapLayer = new google.maps.visualization.HeatmapLayer({
        data: MOCK_INCIDENTS.map(incident => ({
            location: new google.maps.LatLng(incident.position.lat, incident.position.lng),
            weight: incident.weight
        })),
        map: map,
        radius: 40,
        gradient: [
          "rgba(102, 255, 0, 0)",
          "rgba(147, 255, 0, 1)",
          "rgba(193, 255, 0, 1)",
          "rgba(238, 255, 0, 1)",
          "rgba(244, 227, 0, 1)",
          "rgba(249, 198, 0, 1)",
          "rgba(255, 170, 0, 1)",
          "rgba(255, 113, 0, 1)",
          "rgba(255, 57, 0, 1)",
          "rgba(255, 0, 0, 1)",
        ],
    });

    return () => {
        heatmapLayer.setMap(null);
    }
  }, [map]);

  return null; // This component doesn't render anything itself
}

function DangerZonePolygon() {
    const map = useMap();

    useEffect(() => {
        if(!map) return;
        const poly = new google.maps.Polygon({
            paths: DANGER_ZONE_POLYGON,
            strokeColor: "#FF0000",
            strokeOpacity: 0.6,
            strokeWeight: 2,
            fillColor: "#FF0000",
            fillOpacity: 0.25,
            map: map,
        });
        
        return () => {
            poly.setMap(null);
        }
    }, [map]);

    return null;
}


type MainMapProps = {
  onUserPositionChange: (position: google.maps.LatLngLiteral) => void;
  userPosition: google.maps.LatLngLiteral;
};

export function MainMap({ onUserPositionChange, userPosition }: MainMapProps) {
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, you'd fetch this from a secure backend
    // For the demo, we use an environment variable
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (key) {
      setApiKey(key);
    } else {
      console.warn("Google Maps API key is missing. Map will not load.");
    }
  }, []);

  if (!apiKey) {
    return (
      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
        <p className="text-white">Map functionality is disabled. Using a static map image.</p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={["visualization"]}>
      <Map
        mapId="aegis-map-dark"
        defaultCenter={userPosition}
        defaultZoom={15}
        gestureHandling={"greedy"}
        disableDefaultUI={true}
        onCameraChanged={(ev) => onUserPositionChange(ev.detail.center)}
        className="w-full h-full"
      >
        <AdvancedMarker position={userPosition} />
        <HeatmapLayer />
        <DangerZonePolygon />
      </Map>
    </APIProvider>
  );
}
