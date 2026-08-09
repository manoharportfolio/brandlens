import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutModal({
  isOpen,
  onClose
}: AboutModalProps) {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl relative"
      >

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold text-neutral-900 mb-4">
          About BrandLens
        </h3>

        <div className="space-y-4 text-neutral-600">

          <p>
            BrandLens is an AI-powered brand identification and authenticity verification tool.
          </p>

          <p>
            In a world where counterfeit products and brand impersonation are increasingly common, BrandLens helps consumers and professionals quickly verify the authenticity of logos they encounter in the wild.
          </p>

          <p>
            Built with React, Tailwind CSS, and Google's Gemini AI.
          </p>

        </div>

      </motion.div>

    </div>
  );
}