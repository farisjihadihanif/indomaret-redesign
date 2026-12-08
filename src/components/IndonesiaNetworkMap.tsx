'use client';

import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type { StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { STORE_LOCATIONS, type StoreLocation } from '@/data/catalog';

type BasemapMode = 'map' | 'satellite' | 'terrain';

const OPENFREEMAP_DARK_STYLE = 'https://tiles.openfreemap.org/styles/fiord';

const SATELLITE_STYLE: StyleSpecification = {
  version: 8,
  name: 'Indomaret Satellite Indonesia',
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    'esri-satellite': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 18,
    },
    'esri-labels': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 18,
    },
  },
  layers: [
    { id: 'sat-bg', type: 'background', paint: { 'background-color': '#09131F' } },
    { id: 'esri-sat-layer', type: 'raster', source: 'esri-satellite', paint: { 'raster-opacity': 1 } },
    { id: 'esri-lbl-layer', type: 'raster', source: 'esri-labels', paint: { 'raster-opacity': 0.92 } },
  ],
};

const TERRAIN_STYLE: StyleSpecification = {
  version: 8,
  name: 'Indomaret Terrain Indonesia',
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    'esri-topo': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 12,
    },
    'esri-labels': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 18,
    },
  },
  layers: [
    { id: 'topo-bg', type: 'background', paint: { 'background-color': '#0B1622' } },
    { id: 'esri-topo-layer', type: 'raster', source: 'esri-topo', paint: { 'raster-opacity': 0.95 } },
    { id: 'esri-topo-lbl', type: 'raster', source: 'esri-labels', paint: { 'raster-opacity': 0.95 } },
  ],
};

function buildGeoJSON(selectedId: string | null) {
  return {
    type: 'FeatureCollection' as const,
    features: STORE_LOCATIONS.map((loc) => {
      const isSelected = loc.id === selectedId;
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [loc.lng, loc.lat],
        },
        properties: {
          id: loc.id,
          name: loc.name,
          city: loc.city,
          province: loc.province,
          hours: loc.hours,
          color: isSelected ? '#FFFFFF' : loc.hours === '24 Jam' ? '#FFCB05' : '#38BDF8',
          strokeColor: isSelected ? '#E31E24' : '#09214D',
          radius: isSelected ? 8.5 : 4.5,
          haloRadius: isSelected ? 20 : 10,
        },
      };
    }),
  };
}

export function IndonesiaNetworkMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const styleReadyRef = useRef(false);
  const is3DRef = useRef(true);
  const selectedIdRef = useRef<string | null>(null);

  const [mode, setMode] = useState<BasemapMode>('map');
  const [is3D, setIs3D] = useState(true);
  const [hovered, setHovered] = useState<StoreLocation | null>(null);
  const [selected, setSelected] = useState<StoreLocation | null>(null);

  is3DRef.current = is3D;
  selectedIdRef.current = selected?.id ?? null;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    try {
      if (typeof maplibregl.setWorkerUrl === 'function') {
        maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs');
      }

      const map = new maplibregl.Map({
        container: el,
        style: OPENFREEMAP_DARK_STYLE,
        center: [117.5, -2.1],
        zoom: 4.35,
        pitch: 44,
        bearing: -6,
        minZoom: 3.3,
        maxZoom: 15,
        maxPitch: 68,
        attributionControl: false,
        cooperativeGestures: true,
      });

      map.addControl(
        new maplibregl.NavigationControl({
          visualizePitch: true,
          showCompass: true,
          showZoom: true,
        }),
        'bottom-right'
      );

      const attachLayers = () => {
        const data = buildGeoJSON(selectedIdRef.current);
        if (!map.getSource('idm-stores')) {
          map.addSource('idm-stores', { type: 'geojson', data });
        } else {
          (map.getSource('idm-stores') as maplibregl.GeoJSONSource).setData(data);
        }

        if (!map.getLayer('idm-halo')) {
          map.addLayer({
            id: 'idm-halo',
            type: 'circle',
            source: 'idm-stores',
            paint: {
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, ['get', 'haloRadius'], 10, ['*', ['get', 'haloRadius'], 1.45]],
              'circle-color': ['get', 'color'],
              'circle-opacity': 0.28,
              'circle-pitch-alignment': 'map',
            },
          });
        }

        if (!map.getLayer('idm-dot')) {
          map.addLayer({
            id: 'idm-dot',
            type: 'circle',
            source: 'idm-stores',
            paint: {
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, ['get', 'radius'], 10, ['+', ['get', 'radius'], 2.5]],
              'circle-color': ['get', 'color'],
              'circle-stroke-width': 2,
              'circle-stroke-color': ['get', 'strokeColor'],
              'circle-opacity': 0.98,
            },
          });
        }

        if (!map.getLayer('idm-label')) {
          map.addLayer({
            id: 'idm-label',
            type: 'symbol',
            source: 'idm-stores',
            minzoom: 5.8,
            layout: {
              'text-field': ['get', 'city'],
              'text-font': ['Noto Sans Regular'],
              'text-size': 11,
              'text-offset': [0, 1.35],
              'text-anchor': 'top',
              'text-optional': true,
            },
            paint: {
              'text-color': '#FFFFFF',
              'text-halo-color': '#061636',
              'text-halo-width': 1.5,
            },
          });
        }
      };

      const onEnter = (e: maplibregl.MapLayerMouseEvent) => {
        map.getCanvas().style.cursor = 'pointer';
        const id = e.features?.[0]?.properties?.id;
        if (id) {
          setHovered(STORE_LOCATIONS.find((s) => s.id === id) ?? null);
        }
      };

      const onLeave = () => {
        map.getCanvas().style.cursor = '';
        setHovered(null);
      };

      const onClick = (e: maplibregl.MapLayerMouseEvent) => {
        const id = e.features?.[0]?.properties?.id;
        const found = STORE_LOCATIONS.find((s) => s.id === id);
        if (found) {
          setSelected(found);
          map.flyTo({
            center: [found.lng, found.lat],
            zoom: 10.2,
            pitch: is3DRef.current ? 52 : 0,
            bearing: is3DRef.current ? -10 : 0,
            duration: 1200,
            essential: true,
          });
        }
      };

      map.on('style.load', () => {
        styleReadyRef.current = true;
        map.resize();
        attachLayers();
        for (const layerId of ['idm-dot', 'idm-halo']) {
          map.off('mouseenter', layerId, onEnter);
          map.off('mousemove', layerId, onEnter);
          map.off('mouseleave', layerId, onLeave);
          map.off('click', layerId, onClick);
          map.on('mouseenter', layerId, onEnter);
          map.on('mousemove', layerId, onEnter);
          map.on('mouseleave', layerId, onLeave);
          map.on('click', layerId, onClick);
        }
      });

      const timer = window.setTimeout(() => map.resize(), 300);
      mapRef.current = map;

      return () => {
        window.clearTimeout(timer);
        styleReadyRef.current = false;
        map.remove();
        mapRef.current = null;
      };
    } catch {
      // Ignore WebGL init failure on unsupported environments
    }
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !styleReadyRef.current) return;
    const src = map.getSource('idm-stores') as maplibregl.GeoJSONSource | undefined;
    src?.setData(buildGeoJSON(selected?.id ?? null));
  }, [selected]);

  const switchMode = (next: BasemapMode) => {
    if (next === mode) return;
    setMode(next);
    const map = mapRef.current;
    if (!map) return;
    styleReadyRef.current = false;
    if (next === 'satellite') map.setStyle(SATELLITE_STYLE);
    else if (next === 'terrain') map.setStyle(TERRAIN_STYLE);
    else map.setStyle(OPENFREEMAP_DARK_STYLE);
  };

  const toggle3D = () => {
    const next = !is3D;
    setIs3D(next);
    mapRef.current?.easeTo({
      pitch: next ? 46 : 0,
      bearing: next ? -6 : 0,
      duration: 600,
    });
  };

  const resetView = () => {
    setSelected(null);
    mapRef.current?.flyTo({
      center: [117.5, -2.1],
      zoom: 4.35,
      pitch: is3D ? 44 : 0,
      bearing: is3D ? -6 : 0,
      duration: 1100,
      essential: true,
    });
  };

  const activeInfo = hovered ?? selected;

  return (
    <div className="indo-map-full">
      <div
        ref={containerRef}
        className="indo-map-canvas"
        aria-label="Peta interaktif 3D jaringan gerai Indomaret seluruh Indonesia"
      />
      <div className="indo-map-scrim" aria-hidden="true" />

      {activeInfo && (
        <div className="indo-map-tooltip" role="status">
          <strong>{activeInfo.name}</strong>
          <span>{activeInfo.city}, {activeInfo.province} · {activeInfo.hours}</span>
          {selected && !hovered ? (
            <button type="button" className="indo-map-reset" onClick={resetView}>
              ↺ Kembali ke Peta Indonesia
            </button>
          ) : (
            <small>Klik titik untuk terbang ke lokasi</small>
          )}
        </div>
      )}

      <div className="indo-map-controls" role="group" aria-label="Pilih tampilan peta">
        <button
          type="button"
          className={mode === 'map' ? 'is-active' : undefined}
          onClick={() => switchMode('map')}
        >
          Map
        </button>
        <button
          type="button"
          className={mode === 'satellite' ? 'is-active' : undefined}
          onClick={() => switchMode('satellite')}
        >
          Satellite
        </button>
        <button
          type="button"
          className={mode === 'terrain' ? 'is-active' : undefined}
          onClick={() => switchMode('terrain')}
        >
          Terrain
        </button>
        <button
          type="button"
          className={`is-3d-btn${is3D ? ' is-active' : ''}`}
          onClick={toggle3D}
        >
          {is3D ? '3D' : '2D'}
        </button>
        {selected && (
          <button type="button" onClick={resetView}>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
