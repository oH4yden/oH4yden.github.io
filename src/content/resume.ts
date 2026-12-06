const [pdfUrl] = Object.values(import.meta.glob<string>('../assets/resume/Hayden-Lau-CV.public.pdf', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
}))

export const resumeDocument = pdfUrl ? {
  url: pdfUrl,
  displayName: 'Hayden-Lau-CV.pdf',
  downloadName: 'Hayden-Lau-CV.pdf',
} : undefined
