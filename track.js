// Track logic, kept separate from the page so it can be tested.
(function (root) {
  const EARTH_RADIUS_M = 6371000;
  const MAX_ACCURACY_M = 50; // ignore vague fixes
  const MIN_STEP_M = 5; // ignore jitter while standing still

  function distance(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLon = (b.lon - a.lon) * rad;
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function shouldAdd(points, next) {
    if (next.accuracy > MAX_ACCURACY_M) return false;
    if (!points.length) return true;
    return distance(points[points.length - 1], next) >= MIN_STEP_M;
  }

  function totalDistance(points) {
    let sum = 0;
    for (let i = 1; i < points.length; i++) sum += distance(points[i - 1], points[i]);
    return sum;
  }

  function toGpx(points) {
    const rows = points.map(
      (p) =>
        `      <trkpt lat="${p.lat}" lon="${p.lon}"><time>${new Date(p.time).toISOString()}</time></trkpt>`
    );
    return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="mapa-gps" xmlns="http://www.topografix.com/GPX/1/1">
  <trk>
    <name>mapa-gps track</name>
    <trkseg>
${rows.join("\n")}
    </trkseg>
  </trk>
</gpx>
`;
  }

  const api = { distance, shouldAdd, totalDistance, toGpx };
  if (typeof module !== "undefined") module.exports = api;
  else root.Track = api;
})(this);
