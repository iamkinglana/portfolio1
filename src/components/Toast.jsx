import { motion } from "framer-motion";

export default function Toast({ toast, setToast }) {
  if (!toast) return null;

  return (
    <motion.div
      className={`fixed bottom-6 right-6 px-4 py-2 rounded-lg shadow-lg ${
        toast.type === "success" ? "bg-green-500" : "bg-red-500"
      } text-white`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {toast.message}
      <button
        onClick={() => setToast(null)}
        className="ml-3 text-sm underline"
      >
        Close
      </button>
    </motion.div>
  );
}
