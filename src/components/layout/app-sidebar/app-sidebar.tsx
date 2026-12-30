"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { cn } from "@/lib/utils"
import { LinkComponentContext, type LinkComponent } from "@/lib/link-component"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/layout/sidebar"
import { AppSidebarContext, CHEVRON_CLASS } from "./app-sidebar-context"
import { AppSidebarSubItem, type AppSidebarSubItemProps } from "./app-sidebar-item"
import { isAnyHrefActive } from "./is-href-active"

const MIN_SKELETON_ROWS = 3
// Anchos fijos (no random): el sidebar puede renderizarse en SSR y un random rompería la hidratación.
const SKELETON_WIDTHS = ["w-20", "w-32", "w-24", "w-16", "w-28"]
const COLLAPSIBLE_GROUP_CLASS = "border-b border-sidebar-foreground/15 last:border-b-0"

export interface AppSidebarProps extends React.ComponentProps<"div"> {
  /** `icon` colapsa a solo íconos; los items con sub-items abren un popover. */
  collapsible?: "offcanvas" | "icon" | "none"
  linkComponent?: LinkComponent
  /** Ruta actual (ej. `usePathname()`); define qué item queda con `aria-current="page"`. */
  activeHref?: string
  /** Se llama al navegar, además de cerrar el panel en mobile. */
  onNavigate?: () => void
  loading?: boolean
}

export function AppSidebar({
  linkComponent = "a",
  activeHref,
  onNavigate,
  loading = false,
  className,
  children,
  ...props
}: AppSidebarProps) {
  // Vive acá y no en cada grupo: en mobile el panel se desmonta al navegar.
  const [openGroups, setOpenGroups] = React.useState<Readonly<Record<string, boolean>>>({})
  const setGroupOpen = React.useCallback(
    (label: string, open: boolean) => setOpenGroups((groups) => ({ ...groups, [label]: open })),
    []
  )
  const value = React.useMemo(
    () => ({ activeHref, loading, onNavigate, openGroups, setGroupOpen }),
    [activeHref, loading, onNavigate, openGroups, setGroupOpen]
  )
  return (
    <LinkComponentContext.Provider value={linkComponent}>
      <AppSidebarContext.Provider value={value}>
        <Sidebar className={cn("top-14! h-[calc(100svh-3.5rem)]!", className)} {...props}>
          <SidebarContent className="pt-2">{children}</SidebarContent>
        </Sidebar>
      </AppSidebarContext.Provider>
    </LinkComponentContext.Provider>
  )
}

// Header y footer viven dentro del único contenedor con scroll: quedan fijos con sticky.
export function AppSidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <SidebarHeader className={cn("sticky top-0 z-10 bg-sidebar", className)} {...props} />
}

export function AppSidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <SidebarFooter className={cn("sticky bottom-0 z-10 mt-auto bg-sidebar", className)} {...props} />
}

/** Sub-items que el ítem va a mostrar abiertos: el skeleton les reserva el lugar. */
function countActiveSubItems(item: React.ReactNode, activeHref: string | undefined) {
  if (!React.isValidElement<{ children?: React.ReactNode }>(item)) return 0
  const subItems = React.Children.toArray(item.props.children).filter(
    (child): child is React.ReactElement<AppSidebarSubItemProps> =>
      React.isValidElement(child) && child.type === AppSidebarSubItem
  )
  return isAnyHrefActive(activeHref, subItems.map((subItem) => subItem.props)) ? subItems.length : 0
}

/** `rows`: una fila por ítem, con la cantidad de sub-items abiertos de cada uno. */
function GroupSkeleton({ rows, className }: { rows: readonly number[]; className?: string }) {
  return (
    <SidebarGroup aria-hidden="true" className={className}>
      <div className="flex h-8 items-center px-2">
        <Skeleton className="h-3 w-16 bg-sidebar-foreground/15" />
      </div>
      <SidebarMenu>
        {rows.map((subItems, index) => (
          <SidebarMenuItem key={index}>
            <div className="flex h-8 items-center gap-2 rounded-md px-2">
              <Skeleton className="size-4 shrink-0 bg-sidebar-foreground/15" />
              <Skeleton className={cn("h-4 bg-sidebar-foreground/15", SKELETON_WIDTHS[index % SKELETON_WIDTHS.length])} />
            </div>
            {subItems > 0 ? (
              <SidebarMenuSub>
                {Array.from({ length: subItems }, (_, subIndex) => (
                  <SidebarMenuSubItem key={subIndex} className="flex h-7 items-center px-2">
                    <Skeleton className="h-4 w-24 bg-sidebar-foreground/15" />
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            ) : null}
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export interface AppSidebarGroupProps {
  label?: string
  /** El título abre y cierra el grupo. Necesita `label`, único en el sidebar. */
  collapsible?: boolean
  /** Solo con `collapsible`: tiene la página actual, así que arranca abierto y se abre al llegar a ella. */
  active?: boolean
  children: React.ReactNode
}

export function AppSidebarGroup({ label, collapsible = false, active = false, children }: AppSidebarGroupProps) {
  const { activeHref, loading, openGroups, setGroupOpen } = React.useContext(AppSidebarContext)
  const { isMobile, state } = useSidebar()
  const isIconOnly = state === "collapsed" && !isMobile
  const collapsibleLabel = collapsible ? label : undefined
  const isOpen = collapsibleLabel === undefined || (openGroups[collapsibleLabel] ?? active)

  React.useLayoutEffect(() => {
    if (collapsibleLabel !== undefined && active) setGroupOpen(collapsibleLabel, true)
  }, [collapsibleLabel, active, setGroupOpen])

  if (loading) {
    const items = React.Children.toArray(children)
    const rowCount = isOpen ? Math.max(items.length, MIN_SKELETON_ROWS) : 0
    return (
      <GroupSkeleton
        rows={Array.from({ length: rowCount }, (_, index) => countActiveSubItems(items[index], activeHref))}
        className={collapsible ? COLLAPSIBLE_GROUP_CLASS : undefined}
      />
    )
  }

  // Colapsado a íconos no hay título para abrir el grupo: se ven todos los íconos.
  if (collapsibleLabel !== undefined && !isIconOnly) {
    return (
      <SidebarGroup className={COLLAPSIBLE_GROUP_CLASS}>
        <Collapsible.Root open={isOpen} onOpenChange={(open) => setGroupOpen(collapsibleLabel, open)}>
          <SidebarGroupLabel
            render={<Collapsible.Trigger />}
            className="w-full cursor-pointer text-sidebar-foreground/80 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
          >
            {label}
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className={CHEVRON_CLASS} />
          </SidebarGroupLabel>
          <Collapsible.Panel render={<SidebarGroupContent />}>
            <SidebarMenu>{children}</SidebarMenu>
          </Collapsible.Panel>
        </Collapsible.Root>
      </SidebarGroup>
    )
  }

  return (
    <SidebarGroup>
      {label ? <SidebarGroupLabel>{label}</SidebarGroupLabel> : null}
      <SidebarGroupContent>
        <SidebarMenu>{children}</SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
