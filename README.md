# mapa-gps

A small web page that shows your location on a map, records your route and saves it as a GPX file.

- Live position and accuracy
- Route line with total distance
- Skips inaccurate fixes and small GPS jitter
- GPX export for other map apps

## Run

```
python -m http.server 8000
```

Open http://localhost:8000. Browsers only share location on `localhost` or over HTTPS, so to use it on a phone, host it over HTTPS (for example with GitHub Pages).

## Limits

- Recording works while the page is open and the screen is on.
- The track is not stored: reloading the page clears it, so save the GPX first.

## Privacy

The track stays in your browser. Map images come from OpenStreetMap, whose servers can see which area you are viewing.

Built with [Leaflet](https://leafletjs.com) and [OpenStreetMap](https://www.openstreetmap.org).
