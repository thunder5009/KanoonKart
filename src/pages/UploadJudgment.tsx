import { useState, useCallback } from 'react'
import type { DragEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  FileText,
  Loader2,
  CheckCircle,
  AlertCircle,
  Scale,
  Users,
  BookOpen,
  ListChecks,
  Gauge,
  X,
} from 'lucide-react'
import GoldButton from '../components/GoldButton'
import { uploadJudgment } from '../lib/api'
import type { JudgmentAnalysis } from '../types'

type UploadStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error'

interface UploadResult {
  upload: {
    filename: string
    content_type: string
    is_scanned: boolean
    extracted_text?: string | null
  }
  analysis: JudgmentAnalysis
}

function UploadJudgment() {
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<UploadResult | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleFile = useCallback(async (selectedFile: File) => {
    setFile(selectedFile)
    setStatus('uploading')
    setErrorMessage('')

    try {
      const data = (await uploadJudgment(selectedFile)) as UploadResult
      setResult(data)
      setStatus('success')
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Upload failed. Please try again.'
      )
      setStatus('error')
    }
  }, [])

  function handleDrop(e: DragEvent) {
    e.preventDefault()
    setStatus('idle')
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) handleFile(droppedFile)
  }

  function handleDragOver(e: DragEvent) {
    e.preventDefault()
    setStatus('dragging')
  }

  function handleDragLeave(e: DragEvent) {
    e.preventDefault()
    setStatus('idle')
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) handleFile(selectedFile)
  }

  function reset() {
    setStatus('idle')
    setFile(null)
    setResult(null)
    setErrorMessage('')
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-semibold text-gold-gradient animate-shimmer sm:text-5xl">
          Judgment Analysis
        </h1>
        <p className="mt-4 max-w-2xl text-base text-textSecondary leading-relaxed">
          Upload a legal judgment (PDF or scanned image) and our AI will extract,
          structure, and summarize it in seconds using advanced NLP.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Upload zone */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`glass-card flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition duration-300 ${
              status === 'dragging'
                ? 'border-gold-300 bg-gold-300/5 shadow-gold'
                : 'border-slate-600/60 hover:border-gold-300/40'
            }`}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".pdf,image/*"
              className="hidden"
              onChange={handleInputChange}
            />

            {status === 'uploading' ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-gold-300" />
                <p className="text-sm text-textSecondary">
                  Analyzing <span className="font-medium text-white">{file?.name}</span>...
                </p>
                <p className="text-xs text-textSecondary">
                  This may take a few seconds depending on document length.
                </p>
              </div>
            ) : status === 'error' ? (
              <div className="flex flex-col items-center gap-4">
                <AlertCircle className="h-12 w-12 text-red-400" />
                <p className="text-sm text-red-400">{errorMessage}</p>
                <GoldButton type="button" variant="outline" onClick={reset}>
                  Try Again
                </GoldButton>
              </div>
            ) : status === 'success' ? (
              <div className="flex flex-col items-center gap-4">
                <CheckCircle className="h-12 w-12 text-emerald-400" />
                <p className="text-sm text-emerald-400">
                  <span className="font-medium">{file?.name}</span> analyzed successfully!
                </p>
                <GoldButton type="button" variant="outline" onClick={reset}>
                  Upload Another
                </GoldButton>
              </div>
            ) : (
              <>
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-300/10">
                  <Upload className="h-8 w-8 text-gold-300" />
                </div>
                <p className="text-base font-medium text-white">
                  Drop your judgment file here
                </p>
                <p className="mt-1 text-sm text-textSecondary">
                  or click to browse — PDF, JPG, PNG supported
                </p>
              </>
            )}
          </div>

          {result?.upload.is_scanned && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-500/10 px-4 py-2 text-xs text-amber-400">
              <AlertCircle className="h-3.5 w-3.5" />
              Scanned document detected — OCR was used for extraction
            </div>
          )}
        </motion.div>

        {/* Results panel */}
        <AnimatePresence>
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="glass-card relative rounded-2xl p-8"
            >
              <button
                type="button"
                onClick={reset}
                className="absolute right-4 top-4 rounded-full p-1.5 text-textSecondary transition hover:bg-white/10 hover:text-white"
                aria-label="Close results"
              >
                <X className="h-4 w-4" />
              </button>

              <h2 className="mb-6 text-xl font-semibold text-white">
                AI Analysis Results
              </h2>

              <div className="space-y-5">
                <ResultItem
                  icon={<Scale className="h-4 w-4" />}
                  label="Case Title"
                  value={result.analysis.case_title}
                />

                <ResultItem
                  icon={<Users className="h-4 w-4" />}
                  label="Parties"
                  value={result.analysis.parties.join(' vs. ') || 'N/A'}
                />

                <ResultItem
                  icon={<FileText className="h-4 w-4" />}
                  label="Verdict"
                  value={result.analysis.verdict}
                />

                <ResultItem
                  icon={<BookOpen className="h-4 w-4" />}
                  label="Relevant Acts"
                  value={result.analysis.relevant_acts.join(', ') || 'N/A'}
                />

                <div>
                  <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gold-300">
                    <FileText className="h-3.5 w-3.5" />
                    Summary
                  </div>
                  <p className="text-sm leading-relaxed text-textSecondary">
                    {result.analysis.summary}
                  </p>
                </div>

                <ResultItem
                  icon={<ListChecks className="h-4 w-4" />}
                  label="Action Items"
                  value={result.analysis.action_items.join(' • ') || 'N/A'}
                />

                <div className="flex items-center gap-3 rounded-xl bg-navy-950/60 p-4">
                  <Gauge className="h-5 w-5 text-gold-300" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-textSecondary">
                      Confidence Score
                    </p>
                    <p className="text-lg font-bold text-white">
                      {(result.analysis.confidence_score * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="ml-auto h-2.5 w-32 overflow-hidden rounded-full bg-slate-700">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${result.analysis.confidence_score * 100}%`,
                      }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-gold-300 to-saffron"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-card flex flex-col items-center justify-center rounded-2xl p-8 text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-300/10">
                <FileText className="h-8 w-8 text-gold-300/50" />
              </div>
              <p className="text-base font-medium text-white/50">
                Analysis will appear here
              </p>
              <p className="mt-1 text-sm text-textSecondary/60">
                Upload a judgment to get started
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function ResultItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gold-300">
        {icon}
        {label}
      </div>
      <p className="text-sm text-textSecondary">{value}</p>
    </div>
  )
}

export default UploadJudgment
