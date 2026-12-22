interface SearchInputProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchInput({ value, placeholder, onChange, onSearch }: SearchInputProps) {
  return (
    <input
      type="search"
      className="text-ellipsis h-11 w-full rounded-lg border border-input bg-transparent px-3.5 text-base shadow-sm placeholder:text-muted-foreground"
      onChange={(event) => onChange(event.target.value)}
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      onKeyDown={(event) => {
        if (event.key === 'Enter') onSearch();
      }}
    />
  );
}
