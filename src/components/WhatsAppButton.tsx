import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_PLACEHOLDER } from '../data'

export default function WhatsAppButton() {
  const reduce = useReducedMotion()

  return (
    <a
      href={WHATSAPP_PLACEHOLDER}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Xavi Hotel on WhatsApp (placeholder number)"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full"
    >
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/40"
          animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      <motion.span
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-lg"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <MessageCircle size={24} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
      </motion.span>
    </a>
  )
}
