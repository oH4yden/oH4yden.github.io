export interface ResumeView {
  page: number
  zoom: number | null
  scrollTop: number
  scrollLeft: number
}

export interface ResumePageSize {
  page: number
  width: number
  height: number
}

export const defaultResumeView: ResumeView = { page: 1, zoom: null, scrollTop: 0, scrollLeft: 0 }
export const minimumResumeZoom = 0.25
export const maximumResumeZoom = 3

export function fitResumeWidth(availableWidth: number, pageWidth: number) {
  return availableWidth / pageWidth
}

export function stepResumeZoom(scale: number, step: -1 | 1) {
  const next = Math.round((scale + step * 0.15) * 100) / 100
  return Math.max(minimumResumeZoom, Math.min(maximumResumeZoom, next))
}

export function resumeDeviceScale(width: number, height: number, devicePixelRatio: number) {
  // Bound backing-store size while leaving the text layer independent of canvas resolution.
  return Math.min(devicePixelRatio, 2, 4096 / Math.max(width, height), Math.sqrt(5_000_000 / (width * height)))
}
