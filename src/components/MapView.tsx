import { useEffect, useRef, useMemo } from 'react'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import type { Obra, TipoObra, EstadoObra } from '@/lib/types'
import { TIPO_OBRA_ICONS_SVG, TIPO_OBRA_COLORS } from '@/lib/constants'
import 'leaflet/dist/leaflet.css'

interface MapViewProps {
  obras: Obra[]
  onMarkerClick: (obra: Obra) => void
}

function createCustomIcon(tipoObra: TipoObra, estado: EstadoObra) {
  const svgIcon = TIPO_OBRA_ICONS_SVG[tipoObra]
  const color = TIPO_OBRA_COLORS[tipoObra]
  
  const iconMarkup = `
    <div style="
      position: relative;
      width: 40px;
      height: 40px;
    ">
      <div style="
        background: ${color};
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 3px solid white;
      ">
        ${svgIcon}
      </div>
    </div>
  `

  const icon = L.divIcon({
    html: iconMarkup,
    className: 'custom-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  })

  return icon
}

function MapUpdater({ obras }: { obras: Obra[] }) {
  const map = useMap()
  const prevObrasRef = useRef<Obra[]>([])

  useEffect(() => {
    if (obras.length > 0 && obras.length !== prevObrasRef.current.length) {
      const bounds = L.latLngBounds(obras.map(obra => [obra.ubicacion_lat, obra.ubicacion_lng]))
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 })
      prevObrasRef.current = obras
    }
  }, [obras, map])

  return null
}

export function MapView({ obras, onMarkerClick }: MapViewProps) {
  const defaultCenter: [number, number] = [-12.0464, -77.0428]
  const defaultZoom = 11
  const iconCacheRef = useRef<Map<string, ReturnType<typeof createCustomIcon>>>(new Map())

  const getOrCreateIcon = (tipoObra: TipoObra, estado: EstadoObra) => {
    const key = `${tipoObra}-${estado}`
    if (!iconCacheRef.current.has(key)) {
      iconCacheRef.current.set(key, createCustomIcon(tipoObra, estado))
    }
    return iconCacheRef.current.get(key)!
  }

  const markers = useMemo(() => {
    return obras.map((obra) => ({
      ...obra,
      icon: getOrCreateIcon(obra.tipo_obra, obra.estado)
    }))
  }, [obras])

  return (
    <div className="w-full h-full relative z-0">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%', position: 'relative', zIndex: 0 }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater obras={obras} />
        {markers.map((obra) => (
          <Marker
            key={obra.id}
            position={[obra.ubicacion_lat, obra.ubicacion_lng]}
            icon={obra.icon}
            eventHandlers={{
              click: () => onMarkerClick(obra),
            }}
          />
        ))}
      </MapContainer>
    </div>
  )
}
