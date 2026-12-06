import { ChevronLeft, ChevronRight, Download, ExternalLink, Maximize, Printer, ZoomIn, ZoomOut } from 'lucide-react'
import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type UIEvent } from 'react'
import { resumeDocument } from '../../content/resume'
import { useWindows } from '../../state/windows'
import type { AppProps } from '../registry'
import { printResume } from './printResume'
import { defaultResumeView, fitResumeWidth, maximumResumeZoom, minimumResumeZoom, stepResumeZoom, type ResumePageSize } from './resumeView'

function LoadingDocument() {
  return <p className="resume-loading" role="status">Loading PDF…</p>
}

function UnavailableDocument() {
  return <p className="resume-error" role="alert">The PDF preview couldn’t load. Open the original PDF or download it using the toolbar.</p>
}

class PdfErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? <UnavailableDocument /> : this.props.children }
}

const PdfDocument = lazy(() => import('./ResumePdf'))

export function Resume({ window }: AppProps) {
  if (resumeDocument) return <ResumeViewer instance={window} document={resumeDocument} />

  return <div className="resume-app">
    <p className="resume-error">The résumé PDF is currently unavailable.</p>
  </div>
}

function ResumeViewer({ instance, document }: { instance: AppProps['window']; document: NonNullable<typeof resumeDocument> }) {
  const view = instance.resume ?? defaultResumeView
  const update = useWindows(state => state.updateResume)
  const scroller = useRef<HTMLDivElement>(null)
  const savedPosition = useRef({ top: view.scrollTop, left: view.scrollLeft })
  const restored = useRef(false)
  const cancelPrint = useRef<(() => void) | undefined>(undefined)
  const [width, setWidth] = useState(0)
  const [count, setCount] = useState<number | null>(null)
  const [size, setSize] = useState<ResumePageSize | null>(null)
  const [failed, setFailed] = useState(false)
  const [printNote, setPrintNote] = useState(false)
  const page = count === null ? view.page : Math.min(view.page, count)
  const scale = !failed && width > 0 && size?.page === page ? view.zoom ?? fitResumeWidth(width, size.width) : null

  useLayoutEffect(() => {
    const element = scroller.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => { cancelPrint.current?.() }, [])

  const handleError = useCallback(() => setFailed(true), [])

  const restoreScroll = useCallback(() => {
    if (restored.current || !scroller.current) return
    restored.current = true
    scroller.current.scrollTo(savedPosition.current)
  }, [])

  function rememberScroll(event: UIEvent<HTMLDivElement>) {
    if (!restored.current) return
    const { scrollTop, scrollLeft } = event.currentTarget
    if (scrollTop !== view.scrollTop || scrollLeft !== view.scrollLeft) update({ scrollTop, scrollLeft })
  }

  function goToPage(target: number) {
    if (count === null || target === page || target < 1 || target > count) return
    savedPosition.current = { top: 0, left: 0 }
    scroller.current?.scrollTo(savedPosition.current)
    update({ page: target, scrollTop: 0, scrollLeft: 0 })
  }

  function handlePrint() {
    cancelPrint.current?.()
    setPrintNote(false)
    cancelPrint.current = printResume(document.url, () => setPrintNote(true))
  }

  return <div className="resume-app">
    <div className="resume-toolbar" role="group" aria-label="Résumé controls">
      <div className="resume-document-info">
        <span className="resume-filename" title={document.displayName}>{document.displayName}</span>
        <div className="resume-paging">
          {count !== null && count > 1 && <button type="button" aria-label="Previous page"
            disabled={page <= 1 || failed} onClick={() => goToPage(page - 1)}><ChevronLeft size={17} aria-hidden="true" /></button>}
          <span className="resume-page-count" aria-live="polite" aria-label={count === null ? 'Page count unavailable' : `Page ${page} of ${count}`}>
            {count === null ? '—' : `${page} / ${count}`}
          </span>
          {count !== null && count > 1 && <button type="button" aria-label="Next page"
            disabled={page >= count || failed} onClick={() => goToPage(page + 1)}><ChevronRight size={17} aria-hidden="true" /></button>}
        </div>
      </div>
      <div className="resume-zoom">
        <button type="button" aria-label="Zoom out" disabled={scale === null || scale <= minimumResumeZoom}
          onClick={() => { if (scale !== null) update({ zoom: stepResumeZoom(scale, -1) }) }}><ZoomOut size={17} aria-hidden="true" /></button>
        <output className="resume-zoom-percentage" aria-label="Current zoom">{scale === null ? '—' : `${Math.round(scale * 100)}%`}</output>
        <button type="button" aria-label="Zoom in" disabled={scale === null || scale >= maximumResumeZoom}
          onClick={() => { if (scale !== null) update({ zoom: stepResumeZoom(scale, 1) }) }}><ZoomIn size={17} aria-hidden="true" /></button>
        <button type="button" aria-label="Fit to width" disabled={scale === null}
          aria-pressed={view.zoom === null} onClick={() => update({ zoom: null })}><Maximize size={17} aria-hidden="true" /></button>
      </div>
      <div className="resume-actions">
        <button type="button" aria-label="Print résumé" onClick={handlePrint}>
          <Printer size={17} aria-hidden="true" />
        </button>
        <a href={document.url} download={document.downloadName} aria-label="Download PDF">
          <Download size={17} aria-hidden="true" />
        </a>
        <a href={document.url} target="_blank" rel="noopener noreferrer" aria-label="Open original PDF">
          <ExternalLink size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
    {printNote && <p className="resume-print-note" role="status">Use the browser’s Print command on the original PDF. You can also open it from the toolbar.</p>}
    <div className="resume-scroll" role="region" aria-label="Résumé document" tabIndex={0} ref={scroller} onScroll={rememberScroll}>
      {failed ? <UnavailableDocument /> : <PdfErrorBoundary onError={handleError}>
        <Suspense fallback={<LoadingDocument />}>
          <PdfDocument url={document.url} page={page} size={size} scale={scale} loading={<LoadingDocument />}
            onCount={setCount} onSize={setSize} onPage={goToPage} onRendered={restoreScroll} onError={handleError} />
        </Suspense>
      </PdfErrorBoundary>}
    </div>
  </div>
}
