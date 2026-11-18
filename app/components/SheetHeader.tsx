import Link from 'next/link'
import type { ReactNode } from 'react'

// A section header drawn as a drawing-sheet title block: the sheet number,
// the title, then any facts about the section, each in its own ruled cell.
// Cells wrap on small screens; every cell draws its own right and bottom
// rule, and the container draws the top and left, so the grid stays closed
// whichever way the cells wrap.

type Cell = { label: string; value: ReactNode }

interface SheetHeaderProps {
  sheet: string
  // Shown in the sheet cell's label; a drawing on a sheet reads "Drg".
  sheetLabel?: string
  title?: ReactNode
  titleId?: string
  // 'h2' for a section header; 'div' when the page's own <h1> already names
  // it and the title block only labels the sheet.
  titleAs?: 'h2' | 'div'
  cells?: Cell[]
  link?: { href: string; label: string }
  tone?: 'paper' | 'ink'
  // A narrow vertical title block, like the strip down a drawing's edge.
  stack?: boolean
  className?: string
}

export default function SheetHeader({
  sheet,
  sheetLabel = 'Sheet',
  title,
  titleId,
  titleAs = 'h2',
  cells = [],
  link,
  tone = 'paper',
  stack = false,
  className = '',
}: SheetHeaderProps) {
  const Title = titleAs
  const classes = ['sheet-header', `sheet-header--${tone}`, stack ? 'sheet-header--stack' : '', titleAs === 'div' ? 'sheet-header--label' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <div className="sheet-header__cell sheet-header__ref">
        <span className="sheet-header__label">{sheetLabel}</span>
        <span className="sheet-header__number">{sheet}</span>
      </div>
      {title && (
        <Title id={titleId} className="sheet-header__cell sheet-header__title section-title font-display font-light">
          {title}
        </Title>
      )}
      {cells.map((cell) => (
        <div key={cell.label} className="sheet-header__cell sheet-header__fact">
          <span className="sheet-header__label">{cell.label}</span>
          <span className="sheet-header__value">{cell.value}</span>
        </div>
      ))}
      {link && (
        <Link prefetch={false} href={link.href} className="sheet-header__cell sheet-header__link">
          <span>{link.label}</span>
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  )
}

// The compact form, for a section whose heading is a sentence rather than
// a title: just the sheet reference, set above the heading.
export function SheetTag({ sheet, label = 'Sheet', tone = 'paper' }: { sheet: string; label?: string; tone?: 'paper' | 'ink' }) {
  return (
    <div className={`sheet-tag sheet-tag--${tone}`}>
      <span className="sheet-header__label">{label}</span>
      <span className="sheet-header__number">{sheet}</span>
    </div>
  )
}
