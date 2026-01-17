import Link from 'next/link';

interface ArticleCardProps {
  date: string;
  author?: string;
  title: string;
  description: string;
  tags?: string[];
  href: string;
  featured?: boolean;
  index?: number;
}

export default function ArticleCard({
  date,
  author,
  title,
  description,
  tags,
  href,
  featured,
  index = 0,
}: ArticleCardProps) {
  if (featured) {
    return (
      <Link
        href={href}
        className="card group block overflow-hidden p-6 opacity-0 animate-fade-in-up"
        style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
      >
        <div className="mb-4 flex items-center gap-3 text-sm text-zinc-500">
          <span>{date}</span>
          {author && (
            <>
              <span className="h-1 w-1 rounded-full bg-zinc-600" />
              <span>{author}</span>
            </>
          )}
        </div>
        
        <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-indigo-400">
          {title}
        </h3>
        
        <p className="mb-4 text-zinc-400 line-clamp-2">
          {description}
        </p>
        
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-indigo-400">
          <span>Read more</span>
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group flex flex-col gap-4 border-b border-zinc-800 py-6 opacity-0 animate-fade-in transition-colors hover:bg-zinc-900/50 sm:flex-row sm:items-start"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
    >
      <div className="flex shrink-0 items-center gap-3 text-sm text-zinc-500 sm:w-32">
        <span>{date}</span>
      </div>
      
      <div className="flex-1">
        <h3 className="mb-2 font-medium text-white transition-colors group-hover:text-indigo-400">
          {title}
        </h3>
        <p className="text-sm text-zinc-500 line-clamp-2">
          {description}
        </p>
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      <div className="flex items-center text-indigo-400 sm:ml-4">
        <svg
          className="h-5 w-5 transition-transform group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>
    </Link>
  );
}
