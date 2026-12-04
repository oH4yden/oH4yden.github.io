export interface Rect { x: number; y: number; width: number; height: number }
export interface Area { width: number; height: number }
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))

export function fit(rect: Rect, area: Area): Rect {
  const width = Math.min(rect.width, area.width)
  const height = Math.min(rect.height, area.height)
  return { width, height, x: clamp(rect.x, 0, area.width - width), y: clamp(rect.y, 0, area.height - height) }
}

export function center(size: Area, area: Area, offset = 0): Rect {
  return fit({ ...size, x: Math.round((area.width - size.width) / 2) + offset,
    y: Math.round((area.height - size.height) / 2) + offset }, area)
}
