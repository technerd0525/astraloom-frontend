import { useEffect, useRef, useState } from 'react'
import { renderAsync } from 'docx-preview'
import { Download, X } from 'lucide-react'
import { fetchResume, resumeSuggestedName, saveResumeAs } from '../../api/client'

function resumeKind(fileName, mimeType) {
  const name = (fileName || '').toLowerCase()
  const mime = (mimeType || '').toLowerCase()
  if (mime === 'application/pdf' || name.endsWith('.pdf')) return 'pdf'
  if (mime.includes('wordprocessingml') || name.endsWith('.docx')) return 'docx'
  if (mime === 'application/msword' || name.endsWith('.doc')) return 'doc'
  return 'other'
}

export default function ResumePreview({ application, onClose }) {
  const panelRef = useRef(null)
  const docxRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [docxError, setDocxError] = useState('')
  const [pdfUrl, setPdfUrl] = useState('')

  useEffect(() => {
    panelRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      onCloseRef.current()
    }
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    setFile(null)
    setError('')
    setDocxError('')
    fetchResume(application._id)
      .then((next) => {
        if (!cancelled) setFile(next)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
    return () => {
      cancelled = true
    }
  }, [application._id])

  const kind = file ? resumeKind(file.fileName, file.mimeType) : ''

  useEffect(() => {
    if (kind !== 'pdf' || !file) {
      setPdfUrl('')
      return
    }
    const url = URL.createObjectURL(file.blob)
    setPdfUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [kind, file])

  useEffect(() => {
    if (kind !== 'docx' || !file || !docxRef.current) return
    let cancelled = false
    const host = document.createElement('div')
    docxRef.current.replaceChildren(host)
    setDocxError('')
    renderAsync(file.blob, host, host, {
      className: 'docx',
      inWrapper: true,
      breakPages: true,
      renderHeaders: true,
      renderFooters: true,
    })
      .then(() => {
        if (cancelled) return
        if (!host.querySelector('section')) setDocxError('This Word resume could not be shown. Download it to read the file.')
      })
      .catch(() => {
        if (!cancelled) setDocxError('This Word resume could not be shown. Download it to read the file.')
      })
    return () => {
      cancelled = true
    }
  }, [kind, file])

  const fileName = file?.fileName || application.resume?.originalName || 'Resume'
  const blocked = kind === 'doc' || kind === 'other' || Boolean(docxError)

  async function saveAs() {
    if (!file) return
    await saveResumeAs(file.blob, resumeSuggestedName(application.name, file.fileName))
  }

  return (
    <div className="resume-preview" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="resume-preview__panel" role="dialog" aria-modal="true" aria-label={`${application.name} resume`} tabIndex={-1} ref={panelRef}>
        <header className="resume-preview__head">
          <div>
            <h2 className="h3">{application.name}</h2>
            <p className="admin-sub">{file ? `${fileName} · Read it here before downloading.` : 'Loading the resume…'}</p>
          </div>
          <div className="resume-preview__actions">
            <button type="button" className="btn btn--primary btn--sm" disabled={!file} onClick={() => saveAs()}>
              <Download size={15} /> Download resume
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close preview">
              <X size={18} />
            </button>
          </div>
        </header>
        <div className="resume-preview__stage">
          {!file && !error && <p className="resume-preview__note">Loading resume…</p>}
          {error && (
            <p className="resume-preview__note" role="alert">
              {error}
            </p>
          )}
          {kind === 'pdf' && pdfUrl && (
            <iframe className="resume-preview__frame" title={`${application.name} resume`} src={pdfUrl} />
          )}
          {kind === 'docx' && !docxError && <div className="resume-preview__docx" ref={docxRef} />}
          {file && blocked && (
            <p className="resume-preview__note" role="status">
              {docxError ||
                (kind === 'doc'
                  ? 'Browsers cannot show this older Word file. Download it to read the resume.'
                  : 'This resume cannot be shown in the browser. Download it to read the file.')}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
