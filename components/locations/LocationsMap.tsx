'use client'

import { useEffect, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { ExpressionSpecification, Map as MapLibreMap, StyleSpecification } from 'maplibre-gl'
import type { Location } from '@/data/locations'

const BRAND = {
  cream: '#FFF5E1',
  paper: '#F7EDD8',
  sand: '#EFE2C2',
  park: '#E6E5C6',
  water: '#A3D9D1', // the teal lifted straight off the wordmark
  waterEdge: '#7FC3B9',
  building: '#EADCBB',
  black: '#0D0D0D',
  yellow: '#FFD000',
  red: '#E8250D',
}

/** `class` is a string property; match beats the removed legacy filter syntax. */
const roadClass = (...classes: string[]) =>
  ['match', ['get', 'class'], classes, true, false] as unknown as ExpressionSpecification

/**
 * Hand-rolled style over OpenFreeMap's OpenMapTiles vector source.
 *
 * Building the style here rather than loading a prebuilt one keeps every color
 * under our control and skips the sprite/glyph fetches entirely — the map draws
 * no text, so place names never fight the brand type. Labels come from our own
 * numbered markers instead.
 */
const style: StyleSpecification = {
  version: 8,
  sources: {
    ofm: {
      type: 'vector',
      url: 'https://tiles.openfreemap.org/planet',
    },
  },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': BRAND.cream } },
    {
      id: 'landcover',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'landcover',
      paint: { 'fill-color': BRAND.paper },
    },
    {
      id: 'landuse',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'landuse',
      paint: { 'fill-color': BRAND.sand, 'fill-opacity': 0.55 },
    },
    {
      id: 'park',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'park',
      paint: { 'fill-color': BRAND.park, 'fill-opacity': 0.9 },
    },
    {
      id: 'water',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'water',
      paint: { 'fill-color': BRAND.water },
    },
    {
      id: 'waterway',
      type: 'line',
      source: 'ofm',
      'source-layer': 'waterway',
      paint: {
        'line-color': BRAND.waterEdge,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.6, 14, 2.4],
      },
    },
    {
      id: 'building',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'building',
      minzoom: 13,
      paint: { 'fill-color': BRAND.building, 'fill-outline-color': 'rgba(13,13,13,0.2)' },
    },
    {
      id: 'roads-minor',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      minzoom: 11,
      filter: roadClass('minor', 'service', 'track'),
      paint: {
        'line-color': 'rgba(13,13,13,0.16)',
        'line-width': ['interpolate', ['linear'], ['zoom'], 11, 0.4, 16, 2],
      },
    },
    {
      id: 'roads-secondary',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: roadClass('secondary', 'tertiary'),
      paint: {
        'line-color': 'rgba(13,13,13,0.26)',
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.4, 16, 3],
      },
    },
    {
      id: 'roads-primary-casing',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: roadClass('primary'),
      paint: {
        'line-color': BRAND.black,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1.6, 16, 6],
        'line-opacity': 0.75,
      },
    },
    {
      id: 'roads-primary',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: roadClass('primary'),
      paint: {
        'line-color': BRAND.cream,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.6, 16, 3.4],
      },
    },
    {
      id: 'roads-major-casing',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: roadClass('motorway', 'trunk'),
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': BRAND.black,
        'line-width': ['interpolate', ['linear'], ['zoom'], 6, 2.6, 10, 5, 16, 12],
      },
    },
    {
      id: 'roads-major',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: roadClass('motorway', 'trunk'),
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': BRAND.yellow,
        'line-width': ['interpolate', ['linear'], ['zoom'], 6, 1.1, 10, 2.4, 16, 7],
      },
    },
    {
      id: 'boundary',
      type: 'line',
      source: 'ofm',
      'source-layer': 'boundary',
      filter: ['<=', ['get', 'admin_level'], 6],
      paint: {
        'line-color': 'rgba(13,13,13,0.3)',
        'line-dasharray': [2, 3],
        'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 12, 1.4],
      },
    },
  ],
}

function buildMarker(location: Location, index: number) {
  const el = document.createElement('button')
  el.type = 'button'
  el.setAttribute('aria-label', location.name)
  el.className = 'chwf-pin'
  el.innerHTML = `<span>${index + 1}</span>`
  return el
}

export default function LocationsMap({ locations }: { locations: Location[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    let timeout: number | undefined

    async function init() {
      try {
        const maplibre = await import('maplibre-gl')
        if (cancelled || !container) return

        // MapLibre v6 resolves its worker from `import.meta.url`, which Turbopack
        // rewrites to a hashed chunk path — the worker then 404s and every tile
        // stays unparsed. Point it at the copy vendored into /public instead.
        maplibre.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs')

        const map = new maplibre.Map({
          container,
          style,
          center: [locations[0]?.lng ?? -94.5786, locations[0]?.lat ?? 39.0997],
          zoom: 9.5,
          scrollZoom: false, // page scrolling stays with Locomotive
          attributionControl: { compact: true },
        })

        mapRef.current = map
        map.addControl(new maplibre.NavigationControl({ showCompass: false }), 'bottom-right')

        const bounds = new maplibre.LngLatBounds()

        locations.forEach((location, index) => {
          bounds.extend([location.lng, location.lat])

          const popup = new maplibre.Popup({
            offset: 28,
            closeButton: false,
            className: 'chwf-popup',
          }).setHTML(
            `<p class="chwf-popup-title">${location.name}</p>
             <p class="chwf-popup-address">${location.address}, ${location.city}</p>
             <a class="chwf-popup-link" href="${location.orderingUrl}" target="_blank" rel="noopener noreferrer">Order here →</a>`,
          )

          new maplibre.Marker({ element: buildMarker(location, index) })
            .setLngLat([location.lng, location.lat])
            .setPopup(popup)
            .addTo(map)
        })

        if (locations.length > 1) {
          // The map band is wide and short, so vertical padding is what caps the
          // zoom — keep it tight and let the pins fill the frame.
          map.fitBounds(bounds, {
            padding: { top: 48, bottom: 48, left: 80, right: 80 },
            maxZoom: 11,
            duration: 0,
          })
        }

        // If the vector source never loads (blocked worker, offline tile host),
        // fall back rather than leaving an empty cream box on the page.
        timeout = window.setTimeout(() => {
          if (cancelled) return
          const drewSomething = map.queryRenderedFeatures().length > 0
          if (!drewSomething) setFailed(true)
        }, 7000)
      } catch {
        setFailed(true)
      }
    }

    void init()

    return () => {
      cancelled = true
      if (timeout) window.clearTimeout(timeout)
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [locations])

  // Fallback keeps a working map on the page when the vector renderer cannot run.
  if (failed) {
    return (
      <div className="h-80 md:h-[28rem] border-y-4 border-chwf-black bg-chwf-cream">
        <iframe
          src="https://maps.google.com/maps?q=chick+in+waffle+kansas+city&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Chick-in Waffle locations map"
          className="border-0 grayscale-[45%] contrast-[1.05] sepia-[25%]"
        />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="h-80 md:h-[28rem] border-y-4 border-chwf-black bg-chwf-cream"
      aria-label="Map of Chick-in Waffle locations"
      role="region"
    />
  )
}
