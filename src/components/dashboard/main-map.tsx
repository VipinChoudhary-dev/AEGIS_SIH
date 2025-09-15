"use client";

import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMapsLibrary,
  useMap,
} from "@vis.gl/react-google-maps";
import { useEffect, useState, useMemo } from "react";
import type { Incident } from "@/lib/mock-data";
import { MOCK_INCIDENTS, DANGER_ZONE_POLYGON } from "@/lib/mock-data";
import { AlertTriangle, User } from "lucide-react";

type MainMapProps = {
  onUserPositionChange: (position: google.maps.LatLngLiteral) => void;
  userPosition: google.maps.LatLngLiteral;
};

function HeatmapLayer() {
  const map = useMap();
  const visualization = useMapsLibrary("visualization");

  useEffect(() => {
    if (!map || !visualization) return;

    const data = MOCK_INCIDENTS.map(
      (incident) =>
        new google.maps.LatLng(incident.position.lat, incident.position.lng)
    );

    const heatmap = new visualization.HeatmapLayer({
      data: data,
      radius: 40,
      map: map,
    });

    return () => {
      heatmap.setMap(null);
    };
  }, [map, visualization]);

  return null;
}

function DangerZonePolygon() {
    const map = useMap();
    const maps = useMapsLibrary('maps');

    useEffect(() => {
        if (!map || !maps) return;

        const polygon = new maps.Polygon({
            paths: DANGER_ZONE_POLYGON,
            strokeColor: "#FF0000",
            strokeOpacity: 0.6,
            strokeWeight: 2,
            fillColor: "#FF0000",
            fillOpacity: 0.1,
            map: map,
        });

        return () => {
            polygon.setMap(null);
        };
    }, [map, maps]);

    return null;
}

export function MainMap({ onUserPositionChange, userPosition }: MainMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

  const center = useMemo(() => ({ lat: 34.0522, lng: -118.2437 }), []);

  if (!apiKey) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <p className="text-destructive-foreground bg-destructive p-4 rounded-md">
          Google Maps API Key is missing. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment variables.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={center}
        defaultZoom={15}
        mapId="aegis-map"
        fullscreenControl={false}
        streetViewControl={false}
        mapTypeControl={false}
        styles={[
          {
            featureType: "poi",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "transit",
            stylers: [{ visibility: "off" }],
          }
        ]}
      >
        <HeatmapLayer />
        <DangerZonePolygon />

        {MOCK_INCIDENTS.map((incident) => (
          <AdvancedMarker
            key={incident.id}
            position={incident.position}
            onClick={() => setSelectedIncident(incident)}
          >
            <button className="focus:outline-none">
              <AlertTriangle className="h-6 w-6 text-yellow-500 drop-shadow-lg" />
            </button>
          </AdvancedMarker>
        ))}

        {selectedIncident && (
          <InfoWindow
            position={selectedIncident.position}
            onCloseClick={() => setSelectedIncident(null)}
          >
            <div className="p-2 max-w-xs">
              <h3 className="font-bold text-lg">{selectedIncident.type}</h3>
              <p className="text-sm text-muted-foreground">{selectedIncident.time}</p>
              <p className="mt-2 text-base">{selectedIncident.description}</p>
            </div>
          </InfoWindow>
        )}

        <AdvancedMarker
          position={userPosition}
          draggable={true}
          onDragEnd={(e) =>
            onUserPositionChange({
              lat: e.latLng?.lat() ?? userPosition.lat,
              lng: e.latLng?.lng() ?? userPosition.lng,
            })
          }
        >
          <div className="h-8 w-8 rounded-full bg-primary border-2 border-primary-foreground shadow-lg flex items-center justify-center">
             <User className="h-5 w-5 text-primary-foreground" />
          </div>
        </AdvancedMarker>
      </Map>
    </APIProvider>
  );
}
