interface SectionIndicatorProps {
  active?: string;
  items?: string[];
  className?: string;
}

export function SectionIndicator({
  active = '01',
  items = ['01', '02', '03'],
  className = '',
}: SectionIndicatorProps) {
  return (
    <div
      className={`hidden xl:flex flex-col items-center gap-2.5 select-none text-[10px] font-medium tracking-wider ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => {
        const isActive = item === active;
        return (
          <div key={item} className="flex flex-col items-center gap-2">
            <span
              className={
                isActive ? 'text-[#111111] font-semibold' : 'text-[#9CA3AF]'
              }
            >
              {item}
            </span>
            {isActive && <span className="w-[1px] h-5 bg-[#D1D5DB]" />}
          </div>
        );
      })}
    </div>
  );
}
