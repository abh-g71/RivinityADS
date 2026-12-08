'use client'

import { useEffect } from 'react'
import { Circle, MapContainer, TileLayer, useMap } from 'react-leaflet'

const REGION_VIEWS: Array<{ center: [number, number]; zoom: number; radius: number }> = [
  { center: [39, -98], zoom: 2.4, radius: 2_200_000 },
  { center: [50, 15], zoom: 3.2, radius: 1_150_000 },
  { center: [20, 105], zoom: 2.4, radius: 2_700_000 },
]

function FollowRegion({ selected }: { selected: number }) {
  const map = useMap()
  const region = REGION_VIEWS[selected]

  useEffect(() => {
    map.flyTo(region.center, region.zoom, { duration: 0.65 })
  }, [map, region])

  return null
}

export default function RegionMiniMap({ selected, regionName }: { selected: number; regionName: string }) {
  const region = REGION_VIEWS[selected]

  return (
    <div className="relative isolate z-0 h-28 overflow-hidden rounded-lg border border-black/10 bg-[#e8ece8]" role="img" aria-label={`Map highlighting ${regionName}`}>
      <MapContainer center={region.center} zoom={region.zoom} zoomControl={false} scrollWheelZoom={false} doubleClickZoom={false} dragging={false} touchZoom={false} keyboard={false} attributionControl className="h-full w-full">
        <TileLayer attribution="Tiles &copy; Esri" url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}" maxZoom={19} />
        <Circle center={region.center} radius={region.radius} pathOptions={{ color: '#15803D', fillColor: '#16A34A', fillOpacity: 0.28, weight: 2 }} />
        <FollowRegion selected={selected} />
      </MapContainer>
    </div>
  )
}
