import { motion, AnimatePresence } from "framer-motion";

export default function AuthPopup({ type, message, show, onClose }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="popup-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="popup-box"
            initial={{ scale: 0.7, y: 80, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.7, y: 80, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="popup-icon">
              {type === "success" && "✅"}
              {type === "error" && "❌"}
              {type === "server" && "⚠️"}
            </div>

            <h3>{message}</h3>

            <button className="btn-primary" onClick={onClose}>
              OK
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}