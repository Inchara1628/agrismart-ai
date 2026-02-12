// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format time ago
export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  
  return Math.floor(seconds) + ' seconds ago';
};

// Calculate level from points
export const calculateLevel = (points) => {
  return Math.floor(points / 500) + 1;
};

// Calculate progress to next level
export const calculateLevelProgress = (points) => {
  const currentLevelPoints = points % 500;
  return (currentLevelPoints / 500) * 100;
};

// Validate phone number
export const validatePhone = (phone) => {
  return /^[0-9]{10}$/.test(phone);
};

// Validate PIN
export const validatePin = (pin) => {
  return /^[0-9]{4}$/.test(pin);
};

// Format phone number
export const formatPhone = (phone) => {
  if (phone.length === 10) {
    return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return phone;
};

// Get greeting based on time
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

// Get greeting in Kannada
export const getGreetingKn = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'ಶುಭೋದಯ';
  if (hour < 17) return 'ಶುಭ ಮಧ್ಯಾಹ್ನ';
  return 'ಶುಭ ಸಂಜೆ';
};

// Truncate text
export const truncateText = (text, length = 100) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

// Generate random color for avatar
export const getAvatarColor = (name) => {
  const colors = [
    '#00ff88', '#00d4ff', '#ff0080', '#ff6b35', 
    '#9333ea', '#f59e0b', '#10b981', '#3b82f6'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};