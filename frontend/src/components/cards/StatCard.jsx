import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-xl shadow-md p-5 flex justify-between items-center"
    >
      <div>
        <p className="text-gray-500 text-sm">{title}</p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>
      </div>

      <div
        className="text-white text-3xl p-4 rounded-full"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
    </motion.div>
  );
}