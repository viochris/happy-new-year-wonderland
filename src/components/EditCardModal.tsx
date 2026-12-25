import { useEffect, useRef, useState } from 'react'
import { QUICK_WISH_TEMPLATES } from '../data/greetings'
import type { GreetingCardData } from '../utils/cardParams'
import { CloseCrossGlyph, EnvelopeGlyph } from './Icons'

interface EditCardModalProps {
  isOpen: boolean
  card: GreetingCardData
  onSave: (updated: Pick<GreetingCardData, 'to' | 'from' | 'msg'>) => void
  onClose: () => void
}

export function EditCardModal({
  isOpen,
  card,
  onSave,
  onClose,
}: EditCardModalProps) {
  const toInputRef = useRef<HTMLInputElement | null>(null)
  const [toVal, setToVal] = useState(card.to)
  const [fromVal, setFromVal] = useState(card.from)
  const [msgVal, setMsgVal] = useState(card.msg)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    setToVal(card.to)
    setFromVal(card.from)
    setMsgVal(card.msg)
    setError(null)
    window.setTimeout(() => toInputRef.current?.focus(), 40)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, card, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!toVal.trim() || !fromVal.trim() || !msgVal.trim()) {
      setError('Please enter recipient name, sender name, and your New Year message.')
      return
    }
    onSave({
      to: toVal.trim().slice(0, 48),
      from: fromVal.trim().slice(0, 48),
      msg: msgVal.trim().slice(0, 1200),
    })
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B19]/85 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="modal-reveal w-full max-w-lg rounded-2xl border border-[#F7D060]/45 bg-[#0F162E] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-hand text-lg font-semibold text-[#FF9F45]">
              Personalize Your Keepsake
            </p>
            <h2
              id="edit-modal-title"
              className="font-editorial text-2xl font-bold text-[#FAF6EE] sm:text-3xl"
            >
              Edit New Year Card
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close card editor"
            className="press-scale inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#FAF6EE]/18 text-[#CBD5E8] hover:border-[#F7D060] hover:text-[#FAF6EE]"
          >
            <CloseCrossGlyph className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-to"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                To
              </label>
              <input
                ref={toInputRef}
                id="modal-to"
                type="text"
                maxLength={48}
                value={toVal}
                onChange={(e) => setToVal(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 text-sm text-[#FAF6EE] focus:border-[#F7D060]"
              />
            </div>

            <div>
              <label
                htmlFor="modal-from"
                className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
              >
                From
              </label>
              <input
                id="modal-from"
                type="text"
                maxLength={48}
                value={fromVal}
                onChange={(e) => setFromVal(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 text-sm text-[#FAF6EE] focus:border-[#F7D060]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-msg"
              className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E8]"
            >
              Greeting Message
            </label>
            <textarea
              id="modal-msg"
              rows={6}
              maxLength={1200}
              value={msgVal}
              onChange={(e) => setMsgVal(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#FAF6EE]/18 bg-[#070B19] px-3.5 py-2.5 text-sm text-[#FAF6EE] focus:border-[#F7D060]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_WISH_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => setMsgVal(tpl.text)}
                  className="press-scale min-h-9 rounded-lg border border-[#FAF6EE]/15 bg-[#070B19]/75 px-2.5 text-xs text-[#CBD5E8] hover:border-[#F7D060]/60 hover:text-[#FAF6EE]"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#F472B6]">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="press-scale min-h-11 rounded-xl border border-[#FAF6EE]/18 px-4 text-sm font-medium text-[#CBD5E8] hover:text-[#FAF6EE]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="press-scale inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F7D060] px-5 text-sm font-semibold text-[#070B19] hover:bg-[#ffe082]"
            >
              <EnvelopeGlyph className="h-4 w-4" />
              <span>Save Greeting</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
