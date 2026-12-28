interface CloseButtonProps {
  label: string;
  onClick: () => void;
}

export default function CloseButton({ label, onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-4 fill-none stroke-current stroke-[1.5]"
      >
        <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
      </svg>
    </button>
  );
}
