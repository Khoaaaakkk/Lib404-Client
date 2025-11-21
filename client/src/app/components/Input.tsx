export const Input = ({
  label,
  name,
  type,
  placeholder,
  required,
  className,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <label htmlFor={name}>
      <span className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </span>
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        required={required}
        className={className}
        onChange={onChange}
      />
    </label>
  );
};
