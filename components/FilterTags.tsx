'use client';

interface FilterTagsProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterTags({
  categories,
  selectedCategory,
  onCategoryChange,
}: FilterTagsProps) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-zinc-500">
        Categories
      </h4>
      <div className="flex flex-col gap-1">
        {categories.map((category) => {
          const isActive = selectedCategory === category || 
            (category === 'all categories' && selectedCategory === 'all');
          
          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`rounded-md px-3 py-2 text-left text-sm transition-all ${
                isActive
                  ? 'bg-indigo-500/10 font-medium text-indigo-400'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
