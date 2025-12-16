import { MapContainer, TileLayer, Polygon, CircleMarker, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import './MapShell.css'

export type AreaPolygon = {
  id: string
  name: string
  coords: [number, number][]
  color: string
  metricLabel?: string
}

export type PoiMarker = {
  id: string
  name: string
  position: [number, number]
  type: 'cafe' | 'gym' | 'park' | 'library' | 'shop' | 'mosque'
}

type MapShellProps = {
  center: [number, number]
  zoom?: number
  areas?: AreaPolygon[]
  pois?: PoiMarker[]
}

export const MapShell = ({ center, zoom = 12, areas = [], pois = [] }: MapShellProps) => {
  return (
    <div className="map-shell">
      {/* @ts-expect-error react-leaflet typing mismatch in this template usage is safe for demo */}
      <MapContainer center={center} zoom={zoom} scrollWheelZoom className="map-shell-container">
        {/* @ts-expect-error attribution prop is valid at runtime */}
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {areas.map((area) => (
          <Polygon key={area.id} positions={area.coords} pathOptions={{ color: area.color, weight: 2, fillOpacity: 0.25 }}>
            {/* @ts-expect-error sticky tooltip prop is valid at runtime */}
            <Tooltip sticky>
              <div>
                <strong>{area.name}</strong>
                {area.metricLabel && <div>{area.metricLabel}</div>}
              </div>
            </Tooltip>
          </Polygon>
        ))}
        {pois.map((poi) => (
          <CircleMarker
            key={poi.id}
            {...({
              center: poi.position,
              radius: 6,
              pathOptions: { color: '#0b5ed7', fillColor: '#0b5ed7', fillOpacity: 0.8 },
            } as any)}
          >
            <Tooltip>{poi.name}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}


