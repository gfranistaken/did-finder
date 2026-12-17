import type { DIDRequirement } from '@/lib/types';

interface Props {
  req: DIDRequirement;
  depth?: number;
}

export default function Requirement({ req, depth = 0 }: Props) {
  const isTopLevel = depth === 0;
  const hasChildren = req.children && req.children.length > 0;

  return (
    <div className={isTopLevel ? 'mt-8 print-req-block' : ''}>
      <div
        className={`flex items-start ${
          depth > 0
            ? `border-l-[1.5px] border-slate-200 dark:border-slate-800 pl-5 pt-2.5 ${!hasChildren ? 'pb-0.5' : ''}`
            : ''
        }`}
        style={depth > 0 ? { marginLeft: (depth - 1) * 20 + 16 } : undefined}
      >
        <div className={`leading-[1.72] ${isTopLevel ? 'text-[15px]' : 'text-[14.5px]'}`}>
          <span
            className={`font-mono font-medium mr-2.5 inline-block tracking-[0.01em] ${
              isTopLevel
                ? 'text-[13.5px] text-emerald-700 dark:text-emerald-400 min-w-[20px] print-req-num-top'
                : 'text-[12.5px] text-slate-400 dark:text-slate-500 print-req-num-sub'
            }`}
          >
            {req.number}
          </span>
          <span
            className={`${
              isTopLevel ? 'font-semibold' : 'font-[550]'
            } tracking-[-0.008em] text-slate-900 dark:text-white print-ink`}
          >
            {req.title}
          </span>
          {req.content && (
            <span className="ml-1 font-normal text-slate-600 dark:text-slate-300 print-body-text">
              {req.content}
            </span>
          )}
          {req.asterisk && (
            <span className="ml-1.5 inline-block rounded-[3px] bg-amber-50 px-[5px] py-[1px] font-sans text-[10px] font-medium text-amber-600 dark:bg-amber-950/60 dark:text-amber-300 print-tailorable">
              tailorable
            </span>
          )}
        </div>
      </div>

      {hasChildren && (
        <div
          className={
            depth > 0
              ? 'border-l-[1.5px] border-slate-200 dark:border-slate-800 pl-5 pb-1'
              : ''
          }
          style={depth > 0 ? { marginLeft: (depth - 1) * 20 + 16 } : undefined}
        >
          {req.children.map((child) => (
            <Requirement key={child.number} req={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
