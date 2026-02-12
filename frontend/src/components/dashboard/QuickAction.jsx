import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const QuickAction = ({ icon: Icon, label, description, path, color = 'primary' }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate(path)}
      className="glass rounded-xl p-6 cursor-pointer hover:neon-border transition-all"
    >
      <div className={`p-4 rounded-full bg-${color}/20 w-fit mb-4`}>
        <Icon className={`text-${color}`} size={32} />
      </div>
      <h3 className="text-xl font-bold mb-2">{label}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </motion.div>
  );
};

export default QuickAction;