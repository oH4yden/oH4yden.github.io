export function printResume(url: string, onFallback: () => void) {
  const userAgent = navigator.userAgent
  const desktopChromium = /\b(?:Chrome|Edg)\//.test(userAgent) && !/Android|iPhone|iPad/.test(userAgent)
  if (!desktopChromium || !navigator.pdfViewerEnabled) {
    window.open(url, '_blank', 'noopener,noreferrer')
    onFallback()
    return
  }

  const frame = document.createElement('iframe')
  frame.className = 'resume-print-frame'
  frame.title = 'Original résumé for printing'
  frame.tabIndex = -1
  frame.setAttribute('aria-hidden', 'true')
  frame.src = url

  const timeout = window.setTimeout(fallback, 12_000)
  function dispose() {
    window.clearTimeout(timeout)
    frame.remove()
  }
  function fallback() {
    dispose()
    onFallback()
  }

  frame.addEventListener('load', () => {
    window.clearTimeout(timeout)
    try {
      const target = frame.contentWindow
      if (!target || target.document.contentType !== 'application/pdf') {
        fallback()
        return
      }
      target.addEventListener('afterprint', dispose, { once: true })
      target.print()
    } catch {
      fallback()
    }
  }, { once: true })
  frame.addEventListener('error', fallback, { once: true })
  document.body.append(frame)
  return dispose
}
