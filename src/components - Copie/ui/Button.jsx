const Button = ({ children }) => {
  return (
    <button className="bg-[#D4AF37] text-[#6B0F1A] px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
      {children}
    </button>
  );
};

export default Button;