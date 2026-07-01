import L from "leaflet";

const markerSrc = `${import.meta.env.BASE_URL}images/map/wells-map-marker.svg`;

/** Wells-branded map pin (matches public/images/map/wells-map-marker.svg). */
export const wellsStationIcon = L.icon({
  iconUrl: markerSrc,
  iconRetinaUrl: markerSrc,
  iconSize: [48, 60],
  iconAnchor: [24, 60],
  popupAnchor: [0, -56],
  tooltipAnchor: [24, 28],
  className: "wells-leaflet-marker-icon",
});
