import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle className="text-primary" size={24} />,
    error: <XCircle className="text-red-500" size={24} />,
    info: <Info className="text-secondary" size={24} />,
  };

  const colors = {
    success: 'border-primary',
    error: 'border-red-500',
    info: 'border-secondary',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className={`
          fixed top-4 right-4 z-50
          glass rounded-lg p-4 pr-12
          border-l-4 ${colors[type]}
          shadow-lg max-w-md
        `}
      >
        <div className="flex items-center gap-3">
          {icons[type]}
          <p className="text-white">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <X size={20} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;