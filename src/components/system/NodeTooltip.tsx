import type { SystemNode } from '@/types/content'
import { useContent } from '@/i18n'
import { cn } from '@/lib/cn'

const accentText = {
  blue: 'text-accent',
  green: 'text-ok',
  violet: 'text-ai',
  amber: 'text-warn',
} as const

/** Technical panel describing one system node. Shared by the 3D scene and the 2D fallback. */
export function NodeTooltip({ node, pinned, id }: { node: SystemNode; pinned: boolean; id?: string }) {
  const { rtl, t } = useContent()
  return (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      id={id}
      role="tooltip"
      className="w-60 border border-line-strong bg-ink-900/95 px-3.5 py-3 text-start shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <span className={cn('font-mono text-[11px] font-medium uppercase tracking-[0.14em]', accentText[node.accent])}>
          {node.label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">{pinned ? t.hero.pinned : t.hero.node}</span>
      </div>
      <p className="mt-1.5 text-[13px] font-medium text-fg">{node.role}</p>
      <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">{node.description}</p>
    </div>
  )
}
