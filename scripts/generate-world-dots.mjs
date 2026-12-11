import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { feature } from 'topojson-client'

const WIDTH = 1000
const HEIGHT = 460
const GRID_STEP = 8

// Natural Earth I projection bounds when cropped to lat [-58, 82] (omits Antarctica).
const LAT_MIN_DEG = -58
const LAT_MAX_DEG = 82
const DEG_TO_RAD = Math.PI / 180
const RAD_TO_DEG = 180 / Math.PI

const NE_L0 = 0.8707
const NE_L1 = -0.131979
const NE_L2 = -0.013791
const NE_L3 = 0.003971
const NE_L4 = -0.001529

const NE_D0 = 1.007226
const NE_D1 = 0.015085
const NE_D2 = -0.044475
const NE_D3 = 0.028874
const NE_D4 = -0.005916

function forwardNaturalEarth(lonDeg, latDeg) {
  const lambda = lonDeg * DEG_TO_RAD
  const phi = latDeg * DEG_TO_RAD
  const phi2 = phi * phi
  const phi4 = phi2 * phi2
  const x = lambda * (NE_L0 + phi2 * (NE_L1 + phi2 * (NE_L2 + phi4 * (NE_L3 + phi2 * NE_L4))))
  const y = phi * (NE_D0 + phi2 * (NE_D1 + phi4 * (NE_D2 + phi2 * (NE_D3 + phi2 * NE_D4))))
  return [x, y]
}

function inverseNaturalEarth(nx, ny) {
  let phi = ny / NE_D0
  for (let i = 0; i < 8; i++) {
    const phi2 = phi * phi
    const phi4 = phi2 * phi2
    const f = phi * (NE_D0 + phi2 * (NE_D1 + phi4 * (NE_D2 + phi2 * (NE_D3 + phi2 * NE_D4)))) - ny
    const df =
      NE_D0 +
      3 * NE_D1 * phi2 +
      7 * NE_D2 * phi4 * phi2 +
      9 * NE_D3 * phi4 * phi4 +
      11 * NE_D4 * phi4 * phi4 * phi2
    phi -= f / df
  }
  const phi2 = phi * phi
  const phi4 = phi2 * phi2
  const denom = NE_L0 + phi2 * (NE_L1 + phi2 * (NE_L2 + phi4 * (NE_L3 + phi2 * NE_L4)))
  const lambda = nx / denom
  return [lambda * RAD_TO_DEG, phi * RAD_TO_DEG]
}

const [, yTopRaw] = forwardNaturalEarth(0, LAT_MAX_DEG)
const [, yBottomRaw] = forwardNaturalEarth(0, LAT_MIN_DEG)
const xMaxRaw = Math.PI * NE_L0
const xMinRaw = -xMaxRaw

// Fit cleanly inside WIDTH x HEIGHT with small padding.
const PAD_X = 16
const PAD_Y = 14
const scaleX = (WIDTH - PAD_X * 2) / (xMaxRaw - xMinRaw)
const scaleY = (HEIGHT - PAD_Y * 2) / (yTopRaw - yBottomRaw)
const SCALE = Math.min(scaleX, scaleY)
const MAP_W = (xMaxRaw - xMinRaw) * SCALE
const MAP_H = (yTopRaw - yBottomRaw) * SCALE
const OFFSET_X = (WIDTH - MAP_W) / 2
const OFFSET_Y = (HEIGHT - MAP_H) / 2

function project(lonDeg, latDeg) {
  const [nx, ny] = forwardNaturalEarth(lonDeg, latDeg)
  const x = OFFSET_X + (nx - xMinRaw) * SCALE
  const y = OFFSET_Y + (yTopRaw - ny) * SCALE
  return [Number(x.toFixed(1)), Number(y.toFixed(1))]
}

function unproject(x, y) {
  const nx = (x - OFFSET_X) / SCALE + xMinRaw
  const ny = yTopRaw - (y - OFFSET_Y) / SCALE
  return inverseNaturalEarth(nx, ny)
}

function pointInRing(lon, lat, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0]
    const yi = ring[i][1]
    const xj = ring[j][0]
    const yj = ring[j][1]
    const intersects = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    if (intersects) inside = !inside
  }
  return inside
}

function pointInPolygonCoords(lon, lat, rings) {
  if (!pointInRing(lon, lat, rings[0])) return false
  for (let i = 1; i < rings.length; i++) {
    if (pointInRing(lon, lat, rings[i])) return false
  }
  return true
}

function extractPolygons(geojson) {
  const polygons = []
  function addGeometry(geom) {
    if (!geom) return
    if (geom.type === 'Polygon') {
      polygons.push(geom.coordinates)
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) polygons.push(poly)
    } else if (geom.type === 'GeometryCollection') {
      for (const g of geom.geometries) addGeometry(g)
    }
  }
  if (geojson.type === 'FeatureCollection') {
    for (const f of geojson.features) addGeometry(f.geometry)
  } else if (geojson.type === 'Feature') {
    addGeometry(geojson.geometry)
  } else {
    addGeometry(geojson)
  }

  return polygons.map((rings) => {
    let minLon = Infinity
    let maxLon = -Infinity
    let minLat = Infinity
    let maxLat = -Infinity
    for (const [lon, lat] of rings[0]) {
      if (lon < minLon) minLon = lon
      if (lon > maxLon) maxLon = lon
      if (lat < minLat) minLat = lat
      if (lat > maxLat) maxLat = lat
    }
    return { rings, minLon, maxLon, minLat, maxLat }
  })
}

function isLand(lon, lat, indexedPolygons) {
  for (const poly of indexedPolygons) {
    if (lon < poly.minLon || lon > poly.maxLon || lat < poly.minLat || lat > poly.maxLat) continue
    if (pointInPolygonCoords(lon, lat, poly.rings)) return true
  }
  return false
}

// Deterministic hash so a scattered subset of land dots render slightly brighter.
function isBrightDot(col, row) {
  let h = Math.imul(col + 1, 374761393) ^ Math.imul(row + 1, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h = h ^ (h >>> 16)
  return (h >>> 0) % 14 === 0
}

const topoPath = resolve('node_modules/world-atlas/land-50m.json')
const topology = JSON.parse(readFileSync(topoPath, 'utf8'))
const landGeoJson = feature(topology, topology.objects.land)
const indexedPolygons = extractPolygons(landGeoJson)

const dots = []
const bright = []

for (let row = 0, y = PAD_Y; y <= HEIGHT - PAD_Y; row++, y += GRID_STEP) {
  for (let col = 0, x = PAD_X; x <= WIDTH - PAD_X; col++, x += GRID_STEP) {
    const [lon, lat] = unproject(x, y)
    if (lon < -180 || lon > 180 || lat < LAT_MIN_DEG || lat > LAT_MAX_DEG) continue
    if (!isLand(lon, lat, indexedPolygons)) continue

    const px = Number(x.toFixed(1))
    const py = Number(y.toFixed(1))
    if (isBrightDot(col, row)) {
      bright.push([px, py])
    } else {
      dots.push([px, py])
    }
  }
}

const CITIES = [
  { name: 'Delhi', lon: 77.209, lat: 28.6139 },
  { name: 'Mumbai', lon: 72.8777, lat: 19.076 },
  { name: 'Bengaluru', lon: 77.5946, lat: 12.9716 },
  { name: 'London', lon: -0.1276, lat: 51.5072 },
  { name: 'New York', lon: -74.006, lat: 40.7128 },
  { name: 'Singapore', lon: 103.8198, lat: 1.3521 },
]

const cities = CITIES.map((city) => {
  const [x, y] = project(city.lon, city.lat)
  return { name: city.name, x, y }
})

const output = {
  width: WIDTH,
  height: HEIGHT,
  dots,
  bright,
  cities,
}

const outPath = resolve('src/data/world-dots.json')
writeFileSync(outPath, `${JSON.stringify(output)}\n`, 'utf8')

console.log(`Generated ${dots.length} base dots + ${bright.length} bright dots (${dots.length + bright.length} total) -> ${outPath}`)
console.log('Cities:', cities)
