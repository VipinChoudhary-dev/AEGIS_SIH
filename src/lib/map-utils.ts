// Ray-casting algorithm to check if a point is inside a polygon.
export function isPointInPolygon(
  point: google.maps.LatLngLiteral,
  polygon: google.maps.LatLngLiteral[]
): boolean {
  let x = point.lat,
    y = point.lng;

  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    let xi = polygon[i].lat,
      yi = polygon[i].lng;
    let xj = polygon[j].lat,
      yj = polygon[j].lng;

    let intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  return inside;
}
