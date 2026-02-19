const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      <div
        className="absolute top-[10%] left-[5%] w-32 h-32 bg-primary/10 rounded-full animate-blob animation-delay-2000"
        style={{ animationDuration: '15s' }}
      ></div>
      <div
        className="absolute top-[60%] left-[20%] w-48 h-48 bg-accent/10 rounded-full animate-blob animation-delay-4000"
        style={{ animationDuration: '20s' }}
      ></div>
      <div
        className="absolute top-[25%] right-[10%] w-24 h-24 bg-primary/10 rounded-2xl animate-blob"
        style={{ animationDuration: '18s' }}
      ></div>
      <div
        className="absolute bottom-[10%] right-[5%] w-40 h-40 bg-accent/5 rounded-full animate-blob animation-delay-6000"
        style={{ animationDuration: '22s' }}
      ></div>
       <div
        className="absolute bottom-[5%] left-[5%] w-16 h-16 bg-primary/10 rounded-full animate-blob animation-delay-8000"
        style={{ animationDuration: '16s' }}
      ></div>
    </div>
  );
};

export default FloatingShapes;
