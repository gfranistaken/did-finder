import type { DIDRequirement } from '@/lib/types';

interface Props {
  req: DIDRequirement;
  depth?: number;
}

export default function Requirement({ req, depth = 0 }: Props) {
  const isTopLevel = depth === 0;
  const hasChildren = req.children && req.children.length > 0;

  return (
    <div className={isTopLevel ? 'mt-7 first:mt-2' : ''}>
      <div
        className={`flex items-start ${depth > 0 ? 'border-l border-slate-200 dark:border-slate-800 pl-5 pt-2.5' : ''}`}
        style={depth > 0 ? { marginLeft: (depth - 1) * 18 + 12 } : undefined}
      >
        <div className={`leading-relaxed ${isTopLevel ? 'text-[14.5px]' : 'text-[14px]'}`}>
          <span
            className={`font-mono font-semibold mr-2.5 inline-block ${
              isTopLevel
                ? 'text-[13px] text-emerald-700 dark:text-emerald-400 min-w-[20px]'
                : 'text-[12px] text-slate-400 dark:text-slate-500'
            }`}
          >
            {req.number}
          </span>
          <span className={`${isTopLevel ? 'font-semibold' : 'font-medium'} text-slate-900 dark:text-white`}>
            {req.title}
          </span>
          {req.content && (
            <span className="ml-1.5 font-normal text-slate-600 dark:text-slate-300">
              {req.content}
            </span>
          )}
          {req.asterisk && (
            <span className="ml-2 inline-block rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
              tailorable
            </span>
          )}
        </div>
      </div>

      {hasChildren && (
        <div
          className={depth > 0 ? 'border-l border-slate-200 dark:border-slate-800 pl-5 pb-1' : ''}
          style={depth > 0 ? { marginLeft: (depth - 1) * 18 + 12 } : undefined}
        >
          {req.children.map((child) => (
            <Requirement key={child.number} req={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
