import { motion } from 'framer-motion';
import Card from '../common/Card';

const StatsCard = ({ icon: Icon, label, value, color = 'primary', link }) => {
  return (
    <Card hover neon>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{label}</p>
          <p className={`text-3xl font-bold text-${color}`}>{value}</p>
        </div>
        <div className={`p-4 rounded-full bg-${color}/20`}>
          <Icon className={`text-${color}`} size={32} />
        </div>
      </div>
      {link && (
        <motion.a
          href={link}
          whileHover={{ x: 5 }}
          className={`text-${color} text-sm mt-2 inline-block`}
        >
          View Details →
        </motion.a>
      )}
    </Card>
  );
};

export default StatsCard;