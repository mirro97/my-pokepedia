// 휴대폰에서 글자가 16px보다 작으면 입력할 때 화면이 확대된다
const SIZE_CLASS_NAMES = {
  md: 'h-11 px-3.5 text-base',
  sm: 'h-9 px-3 text-base md:text-sm',
};

interface SearchInputProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  size?: keyof typeof SIZE_CLASS_NAMES;
}

export default function SearchInput({
  value,
  placeholder,
  onChange,
  onSearch,
  size = 'md',
}: SearchInputProps) {
  return (
    <input
      type="search"
      className={`text-ellipsis w-full rounded-lg border border-input bg-transparent shadow-sm placeholder:text-muted-foreground ${SIZE_CLASS_NAMES[size]}`}
      onChange={(event) => onChange(event.target.value)}
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onSearch?.();
      }}
    />
  );
}
