"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

const COUNTIES = [
  { name: "Dauphin County", center: [-76.78, 40.41] as [number, number], desc: "Harrisburg & surrounding areas" },
  { name: "Cumberland County", center: [-77.24, 40.16] as [number, number], desc: "Carlisle, Mechanicsburg, Camp Hill" },
  { name: "Northumberland County", center: [-76.80, 40.85] as [number, number], desc: "Sunbury, Shamokin, Mount Carmel" },
  { name: "Berks County", center: [-75.93, 40.42] as [number, number], desc: "Reading & surrounding areas" },
  { name: "Schuylkill County", center: [-76.22, 40.70] as [number, number], desc: "Pottsville, Tamaqua, Shenandoah" },
];

// Central PA center point
const MAP_CENTER: [number, number] = [-76.6, 40.5];

export default function ServiceAreaMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
      center: MAP_CENTER,
      zoom: 8,
      attributionControl: false,
    });

    map.current.addControl(new maplibregl.NavigationControl(), "top-right");

    // Add markers for each county
    COUNTIES.forEach((county) => {
      const el = document.createElement("div");
      el.className = "county-marker";
      el.style.cssText = `
        width: 14px;
        height: 14px;
        background: #2e568a;
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        cursor: pointer;
      `;

      const popup = new maplibregl.Popup({ offset: 12, closeButton: false })
        .setHTML(`
          <div style="font-family: 'Inter', sans-serif; padding: 4px 2px;">
            <strong style="font-size: 14px; color: #2e568a;">${county.name}</strong>
            <p style="font-size: 12px; color: #64748b; margin: 4px 0 0;">${county.desc}</p>
          </div>
        `);

      new maplibregl.Marker({ element: el })
        .setLngLat(county.center)
        .setPopup(popup)
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5">
      <div ref={mapContainer} className="w-full h-96 md:h-[500px]" />
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg text-sm">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-primary border-2 border-white shadow" />
          <span className="font-semibold text-fg text-xs">Service Area</span>
        </div>
        <p className="text-fg-muted text-xs">Click markers for details</p>
      </div>
    </div>
  );
}
