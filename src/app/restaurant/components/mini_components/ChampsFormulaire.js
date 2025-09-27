import { motion } from "motion/react";
export  const ChampsFormulaire = ({
  isFocused,
  setIsFocused,
  champs,
  setChamps,
  field,
  type,
  error,
}) => {
  const isActive = isFocused === field || champs;
  return (
    <div className="w-full md:w-4/5 relative group">
      <label
        htmlFor={field}
        className={`absolute left-4 pointer-events-none transition-all duration-300 ease-out z-10 bg-white px-1 ${
          isActive
            ? "top-[-8px] text-xs text-amber-500 font-medium"
            : "top-4 text-sm text-gray-500"
        }`}
      >
        {field}
      </label>
      <input
        id={field}
        type={type || "text"}
        value={champs}
        className={`
          w-full p-4 pt-5 
          border-2 rounded-xl 
          bg-white
          transition-all duration-300 ease-out
          focus:outline-none focus:ring-0
          placeholder-transparent
          ${error 
            ? "border-red-400 focus:border-red-500" 
            : isActive 
              ? "border-amber-400 focus:border-amber-500 shadow-lg shadow-amber-100" 
              : "border-gray-300 hover:border-gray-400 focus:border-amber-400"
          }
        `}
        onFocus={() => setIsFocused(field)}
        onBlur={() => setIsFocused(false)}
        onChange={(e) => setChamps(e.target.value)}
      />
      {error && (
        <motion.span
          className="text-red-500 absolute -bottom-6 left-1 text-sm font-medium flex items-center gap-1"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </motion.span>
      )}
    </div>
  );
};