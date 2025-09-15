"use client";

import Image from 'next/image';

type MainMapProps = {
  onUserPositionChange: (position: google.maps.LatLngLiteral) => void;
  userPosition: google.maps.LatLngLiteral;
};

export function MainMap({ onUserPositionChange, userPosition }: MainMapProps) {
  // Since there is no valid API key, we will display a static map image
  // to avoid the Google Maps API error.
  return (
    <div className="relative w-full h-full">
      <Image
        src="https://picsum.photos/seed/map/1200/800"
        alt="A static map placeholder"
        layout="fill"
        objectFit="cover"
        data-ai-hint="street map"
      />
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <p className="text-white bg-black/50 p-4 rounded-md">Map functionality is disabled. Using a static map image.</p>
      </div>
    </div>
  );
}
