export const Card = ({
  children,
  className = "",
  active = false,
  ...props
}) => (
  <div
    className={`rounded-2xl shadow-lg border-2 transition transform ${
      active
        ? "border-blue-500 bg-white"
        : "border-gray-200 bg-white hover:shadow-xl"
    } ${className}`}
    {...props}
  >
    {children}
  </div>
);

export const Button = ({
  children,
  variant = "primary",
  disabled = false,
  ...props
}) => {
  const baseClass =
    "rounded-2xl px-6 py-3 text-sm font-bold cursor-pointer transition disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-400",
    secondary:
      "bg-white text-blue-500 border-2 border-blue-500 hover:bg-blue-50",
    danger: "bg-red-500 text-white hover:bg-red-600 disabled:bg-gray-400",
    logout: "bg-white text-red-500 hover:bg-red-50",
  };
  return (
    <button
      className={`${baseClass} ${variants[variant]}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export const Badge = ({ children, variant = "default", ...props }) => {
  const variants = {
    default: "bg-blue-100 text-blue-600",
    yellow: "bg-yellow-100 text-yellow-600",
    success: "bg-green-100 text-green-600",
    danger: "bg-red-100 text-red-600",
  };
  return (
    <span
      className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider ${variants[variant]}`}
      {...props}
    >
      {children}
    </span>
  );
};

export const ProgressBar = ({ value = 0, label = "", animated = true }) => (
  <div className="w-full">
    <div className="relative h-10 overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
      <div
        className={`h-full rounded-full bg-gradient-to-r from-yellow-300 to-yellow-400 flex items-center px-4 ${
          animated ? "transition-all duration-1000" : ""
        }`}
        style={{ width: `${value}%` }}
      >
        {value > 20 && (
          <div className="ml-auto text-xs font-bold text-yellow-900">
            {label}
          </div>
        )}
      </div>
    </div>
  </div>
);

export const Avatar = ({ src, alt = "", size = "md", border = true }) => {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
    xl: "h-20 w-20",
  };
  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-full object-cover ${sizes[size]} ${border ? "border-2 border-gray-200" : ""}`}
    />
  );
};

export const SectionTitle = ({ children, icon = "" }) => (
  <h3 className="text-2xl font-bold text-gray-800">
    {icon && <span className="mr-2">{icon}</span>}
    {children}
  </h3>
);

export const TextInput = ({ placeholder = "", error = false, ...props }) => (
  <input
    className={`w-full rounded-2xl border-2 px-4 py-3 text-sm text-gray-800 outline-none transition ${
      error
        ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
        : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
    }`}
    placeholder={placeholder}
    {...props}
  />
);

export const TextArea = ({
  placeholder = "",
  error = false,
  rows = 4,
  ...props
}) => (
  <textarea
    className={`w-full rounded-2xl border-2 px-4 py-4 text-sm text-gray-800 outline-none transition ${
      error
        ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-200"
        : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
    }`}
    rows={rows}
    placeholder={placeholder}
    {...props}
  />
);
