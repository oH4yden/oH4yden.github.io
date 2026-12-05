import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import { resumeDeviceScale, type ResumePageSize } from './resumeView'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

const options = { isEvalSupported: false, enableXfa: false }

function watchAnnotationLinks(element: HTMLDivElement | null) {
  if (!element) return

  const labelLinks = () => {
    for (const link of element.querySelectorAll<HTMLAnchorElement>('.annotationLayer a[href]')) {
      if (link.textContent?.trim() || link.title || link.hasAttribute('aria-label') || link.hasAttribute('aria-labelledby')) continue
      const label = link.target === '_blank'
        ? link.host ? `Open PDF link to ${link.host}${link.pathname}` : 'Open external PDF link'
        : 'Go to linked PDF section'
      link.setAttribute('aria-label', label)
    }
  }

  // PDF.js inserts links asynchronously and rebuilds the annotation layer on zoom.
  const observer = new MutationObserver(labelLinks)
  observer.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] })
  labelLinks()
  return () => observer.disconnect()
}

export default function ResumePdf({ url, page, size, scale, loading, onCount, onSize, onPage, onRendered, onError }: {
  url: string
  page: number
  size: ResumePageSize | null
  scale: number | null
  loading: ReactNode
  onCount: (count: number) => void
  onSize: (size: ResumePageSize) => void
  onPage: (page: number) => void
  onRendered: () => void
  onError: () => void
}) {
  const [document, setDocument] = useState<PDFDocumentProxy | null>(null)
  const navigate = useRef(onPage)

  // React-PDF's link service retains the callback supplied when the document mounts.
  useLayoutEffect(() => { navigate.current = onPage }, [onPage])

  useEffect(() => {
    if (!document || page > document.numPages) return
    let active = true
    document.getPage(page).then(pdfPage => {
      if (!active) return
      const { width, height } = pdfPage.getViewport({ scale: 1 })
      onSize({ page, width, height })
    }, () => { if (active) onError() })
    return () => { active = false }
  }, [document, onError, onSize, page])

  return <Document file={url} options={options} loading={loading} error={null}
    externalLinkTarget="_blank" externalLinkRel="noopener noreferrer" onItemClick={({ pageNumber }) => navigate.current(pageNumber)}
    onLoadSuccess={pdf => { setDocument(pdf); onCount(pdf.numPages) }} onLoadError={onError} onSourceError={onError}>
    {size?.page === page && scale !== null ? <div className="resume-paper-track" ref={watchAnnotationLinks}>
      <Page key={page} pageNumber={page} scale={scale} loading={loading} error={null}
        devicePixelRatio={resumeDeviceScale(size.width * scale, size.height * scale, window.devicePixelRatio || 1)}
        onLoadError={onError} onRenderError={onError} onRenderSuccess={onRendered} />
    </div> : loading}
  </Document>
}
