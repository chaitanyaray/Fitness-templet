const FormInput = ({
    label,
    type = "text",
    name,
    placeholder,
    register,
    errors,
    required = false,
    options = [],
    ...rest
}) => {
    return (
        <div className="flex flex-col gap-2">

            {/* Label */}

            <label
                htmlFor={name}
                className="text-sm font-semibold uppercase tracking-wider text-slate-300"
            >
                {label}
            </label>

            {/* Input */}

            {type !== "select" ? (
                <input
                    id={name}
                    type={type}
                    placeholder={placeholder}
                    {...register(name, {
                        required: required
                            ? `${label} is required`
                            : false,
                    })}
                    {...rest}
                    className="
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-slate-900/80
                        px-5
                        py-4
                        text-white
                        outline-none
                        transition-all
                        duration-300
                        placeholder:text-slate-500
                        focus:border-red-500
                        focus:ring-2
                        focus:ring-red-500/20
                    "
                />
            ) : (
                <select
                    id={name}
                    {...register(name, {
                        required: required
                            ? `${label} is required`
                            : false,
                    })}
                    {...rest}
                    className="
                        w-full
                        rounded-xl
                        border
                        border-white/10
                        bg-slate-900/80
                        px-5
                        py-4
                        text-white
                        outline-none
                        transition-all
                        duration-300
                        focus:border-red-500
                        focus:ring-2
                        focus:ring-red-500/20
                    "
                >
                    <option value="">
                        Select {label}
                    </option>

                    {options.map((option) => (
                        <option
                            key={option.id}
                            value={option.name}
                        >
                            {option.name}
                        </option>
                    ))}
                </select>
            )}

            {/* Error */}

            {errors[name] && (
                <span className="text-sm text-red-500">
                    {errors[name].message}
                </span>
            )}

        </div>
    );
};

export default FormInput;