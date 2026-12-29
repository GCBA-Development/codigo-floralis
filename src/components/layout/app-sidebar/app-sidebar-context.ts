import * as React from "react"

export interface AppSidebarContextValue {
  activeHref?: string
  loading: boolean
  onNavigate?: () => void
  /** Grupos plegables que ya se abrieron o cerraron, por `label`. */
  openGroups: Readonly<Record<string, boolean>>
  setGroupOpen: (label: string, open: boolean) => void
}

export const AppSidebarContext = React.createContext<AppSidebarContextValue>({
  loading: false,
  openGroups: {},
  setGroupOpen: () => {},
})

export const CHEVRON_CLASS = "ml-auto transition-transform in-data-panel-open:rotate-90"

/** Lo provee el item padre cuando muestra sus sub-items en un popover (sidebar colapsado a íconos). */
export const SubItemPopoverContext = React.createContext<{ closePopover?: () => void }>({})
