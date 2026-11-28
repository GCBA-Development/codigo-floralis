"use client"

import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowDown01Icon, Loading03Icon, MoreVerticalIcon } from "@hugeicons/core-free-icons"

import { Button } from "@/components/ui/button"
import { Menu, MenuContent, MenuItem, MenuLinkItem, MenuTrigger } from "@/components/ui/menu"
import { AppLink } from "@/lib/app-link"

export interface PageHeaderAction {
  id?: string
  label: string
  onClick?: () => void
  href?: string
  icon?: IconSvgElement
  disabled?: boolean
  loading?: boolean
  /** Default `outline`. Solo aplica cuando la acción se muestra como botón. */
  variant?: "primary" | "outline"
  destructive?: boolean
}

export const DEFAULT_MAX_VISIBLE_ACTIONS = 2
const MENU_LABEL = "Acciones"

const actionKey = (action: PageHeaderAction) => action.id ?? action.label
const isActionDisabled = (action: PageHeaderAction) => Boolean(action.disabled || action.loading)

function ActionIcon({ action }: { action: PageHeaderAction }) {
  if (action.loading) return <HugeiconsIcon icon={Loading03Icon} strokeWidth={2} className="animate-spin" aria-hidden />
  if (!action.icon) return null
  return <HugeiconsIcon icon={action.icon} strokeWidth={2} aria-hidden />
}

function ActionButton({ action }: { action: PageHeaderAction }) {
  const isDisabled = isActionDisabled(action)
  const variant = action.destructive ? "destructive" : (action.variant ?? "outline")
  const content = (
    <>
      <ActionIcon action={action} />
      {action.label}
    </>
  )
  // Un link deshabilitado no existe en HTML: se degrada a botón deshabilitado.
  if (action.href && !isDisabled) {
    return (
      <Button size="sm" variant={variant} nativeButton={false} render={<AppLink href={action.href} />}>
        {content}
      </Button>
    )
  }
  return (
    <Button size="sm" variant={variant} disabled={isDisabled} aria-busy={action.loading || undefined} onClick={action.onClick}>
      {content}
    </Button>
  )
}

function ActionMenuItem({ action }: { action: PageHeaderAction }) {
  const isDisabled = isActionDisabled(action)
  if (action.href && !isDisabled) {
    return (
      <MenuLinkItem destructive={action.destructive} render={<AppLink href={action.href} />}>
        <ActionIcon action={action} />
        {action.label}
      </MenuLinkItem>
    )
  }
  return (
    <MenuItem destructive={action.destructive} disabled={isDisabled} aria-busy={action.loading || undefined} onClick={action.onClick}>
      <ActionIcon action={action} />
      {action.label}
    </MenuItem>
  )
}

function ActionsMenu({ actions, trigger }: { actions: readonly PageHeaderAction[]; trigger: React.ReactElement }) {
  return (
    <Menu>
      <MenuTrigger render={trigger} />
      <MenuContent>
        {actions.map((action) => (
          <ActionMenuItem key={actionKey(action)} action={action} />
        ))}
      </MenuContent>
    </Menu>
  )
}

/** Desktop: botones o un botón "Acciones" con menú. Desktop y mobile se renderizan ambos y se alternan por CSS (SSR-safe). */
export function PageHeaderDesktopActions({ actions, maxVisible }: { actions: readonly PageHeaderAction[]; maxVisible: number }) {
  if (actions.length <= maxVisible) {
    return (
      <div className="hidden items-center gap-2 md:flex">
        {actions.map((action) => (
          <ActionButton key={actionKey(action)} action={action} />
        ))}
      </div>
    )
  }
  return (
    <div className="hidden md:flex">
      <ActionsMenu
        actions={actions}
        trigger={
          <Button size="sm" variant="outline">
            {MENU_LABEL}
            <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} data-icon="inline-end" aria-hidden />
          </Button>
        }
      />
    </div>
  )
}

/** Mobile: siempre un único botón ícono con menú. */
export function PageHeaderMobileActions({ actions, className }: { actions: readonly PageHeaderAction[]; className?: string }) {
  return (
    <div className={className}>
      <ActionsMenu
        actions={actions}
        trigger={
          <Button size="icon-sm" variant="ghost" aria-label={MENU_LABEL}>
            <HugeiconsIcon icon={MoreVerticalIcon} strokeWidth={2} aria-hidden />
          </Button>
        }
      />
    </div>
  )
}
