import { useEffect } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken =
  'YOUR_MAPBOX_ACCESS_TOKEN';

export default function TourMap() {
  useEffect(() => {
    const geojson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [-112.987418, 37.198125],
          },
          properties: {
            description: 'Zion Canyon National Park',
          },
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [-111.376161, 36.86438],
          },
          properties: {
            description: 'Antelope Canyon',
          },
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [-112.115763, 36.058973],
          },
          properties: {
            description: 'Grand Canyon National Park',
          },
        },
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [-116.107963, 34.011646],
          },
          properties: {
            description: 'Joshua Tree National Park',
          },
        },
      ],
    };

    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      scrollZoom: false,
    });

    const bounds = new mapboxgl.LngLatBounds();

    geojson.features.forEach((marker) => {
      new mapboxgl.Marker()
        .setLngLat(marker.geometry.coordinates)
        .addTo(map);

      new mapboxgl.Popup({
        offset: 30,
        closeOnClick: false,
      })
        .setLngLat(marker.geometry.coordinates)
        .setHTML(`<p>${marker.properties.description}</p>`)
        .addTo(map);

      bounds.extend(marker.geometry.coordinates);
    });

    map.fitBounds(bounds, {
      padding: {
        top: 100,
        bottom: 100,
        left: 50,
        right: 50,
      },
    });

    map.on('load', () => {
      map.addLayer({
        id: 'route',
        type: 'line',
        source: {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: geojson.features.map(
                (f) => f.geometry.coordinates
              ),
            },
          },
        },
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#55c57a',
          'line-opacity': 0.6,
          'line-width': 3,
        },
      });
    });

    return () => map.remove();
  }, []);

  return (
    <section className="section-map">
      <div
        id="map"
        style={{
          height: '500px',
          width: '100%',
        }}
      />
    </section>
  );
}