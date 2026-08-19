'use client'

import { useEffect, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { Map as MapLibreMap, StyleSpecification } from 'maplibre-gl'
import type { Location } from '@/data/locations'

const BRAND = {
  cream: '#FFF5E1',
  paper: '#F3E7CE',
  sand: '#EAD9B4',
  building: '#E9D8B6',
  black: '#0D0D0D',
  yellow: '#FFD000',
}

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
      id: 'park',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'park',
      paint: { 'fill-color': BRAND.paper, 'fill-opacity': 0.9 },
    },
    {
      id: 'water',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'water',
      paint: { 'fill-color': BRAND.sand },
    },
    {
      id: 'building',
      type: 'fill',
      source: 'ofm',
      'source-layer': 'building',
      minzoom: 13,
      paint: { 'fill-color': BRAND.building, 'fill-outline-color': 'rgba(13,13,13,0.18)' },
    },
    {
      id: 'roads-minor',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: ['!in', 'class', 'motorway', 'trunk', 'primary'],
      paint: {
        'line-color': 'rgba(13,13,13,0.18)',
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.4, 14, 1.6],
      },
    },
    {
      id: 'roads-primary',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: ['==', 'class', 'primary'],
      paint: {
        'line-color': 'rgba(13,13,13,0.45)',
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 14, 3],
      },
    },
    {
      id: 'roads-major-casing',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'motorway', 'trunk'],
      paint: {
        'line-color': BRAND.black,
        'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2.4, 14, 8],
      },
    },
    {
      id: 'roads-major',
      type: 'line',
      source: 'ofm',
      'source-layer': 'transportation',
      filter: ['in', 'class', 'motorway', 'trunk'],
      paint: {
        'line-color': BRAND.yellow,
        'line-width': ['interpolate', ['linear'], ['zoom'], 7, 1.2, 14, 5],
      },
    },
    {
      id: 'boundary',
      type: 'line',
      source: 'ofm',
      'source-layer': 'boundary',
      filter: ['<=', 'admin_level', 4],
      paint: {
        'line-color': 'rgba(13,13,13,0.35)',
        'line-dasharray': [3, 2],
        'line-width': 1,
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
          map.fitBounds(bounds, { padding: 90, maxZoom: 12, duration: 0 })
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
