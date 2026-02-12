const Loading = ({ size = 'md', text = 'Loading...' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizes[size]} border-4 border-primary border-t-transparent rounded-full animate-spin`}></div>
      {text && <p className="text-primary text-lg">{text}</p>}
    </div>
  );
};

export default Loading;