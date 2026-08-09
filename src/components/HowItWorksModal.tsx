import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowItWorksModal({
  isOpen,
  onClose
}: HowItWorksModalProps) {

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
          How it works
        </h3>

        <div className="space-y-4 text-neutral-600">

          <p>
            <strong>1. Upload or Scan:</strong> Take a photo of a logo or upload an existing image from your device.
          </p>

          <p>
            <strong>2. AI Analysis:</strong> Our advanced AI model analyzes the visual characteristics of the logo against a vast database of known brands.
          </p>

          <p>
            <strong>3. Review Results:</strong> Get detailed insights including the brand name, history, symbolic meaning, and an authenticity score.
          </p>

          <p>
            <strong>4. Report:</strong> If a logo appears suspicious or modified, you can report it directly to our team for further investigation.
          </p>

        </div>

      </motion.div>

    </div>
  );
}