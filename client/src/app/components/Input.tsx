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
      <span>{label}</span>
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
