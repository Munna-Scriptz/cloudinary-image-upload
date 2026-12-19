const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    className = '',
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

    const variants = {
        primary: "flex items-center gap-1.5 bg-primary-gradient hover:brightness-105 text-[#0A0D14] text-sm font-extrabold px-5 md:px-6 py-2.5 rounded-xl transition-all cursor-pointer",
        secondary: "bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-400",
        ghost: "flex items-center gap-2 bg-slate-900/5 hover:bg-slate-900/10 backdrop-blur-md text-slate-900 text-sm font-bold px-4 md:px-5 py-2.5 rounded-xl transition-all group cursor-pointer",
        danger: "bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-400",
        success: "bg-green-500/15 text-green-400 border border-green-500/20",
        auth: "bg-[linear-gradient(to_right,#540b0b_0%,#a42c2c_50%,#400a0a_100%)] uppercase border border-[#b8892e] font-bold",
    };

    const sizes = {
        sm: "text-xs px-3 py-1.5 rounded-md",
        md: "text-sm px-5 py-2.5 rounded-lg",
        lg: "text-sm px-8 py-3.5 rounded-xl",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && (
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}

            {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
            {isLoading ? 'Loading...' : children}
            {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
        </button>
    );
};

export default Button;