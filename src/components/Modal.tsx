'use client'

import { useEffect } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-[20px] bg-bg-light p-6 shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5 select-none">
          <h2 className="text-xl text-txt-primary">{title}</h2>
          <button
            onClick={onClose}
            className="text-xl text-txt-primary hover:text-txt active:text-err transition-colors cursor-pointer leading-none"
            aria-label="Bezárás"
          >
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}