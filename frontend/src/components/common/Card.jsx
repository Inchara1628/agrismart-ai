import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  neon = false,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5 } : {}}
      className={`
        glass rounded-xl p-6
        ${hover ? 'card-hover' : ''}
        ${neon ? 'neon-border' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;