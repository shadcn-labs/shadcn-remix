import { Tabs, TabList, Tab, TabPanel } from 'remix/ui/tabs'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface TabsComponentProps {
  defaultActiveTab?: string
  activeTab?: string
  onActiveTabChange?: (tab: string) => void
  disabled?: boolean
  children?: RemixNode
}

const tabsStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: '100%',
})

const tabListStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0',
  backgroundColor: 'var(--muted)',
  borderRadius: 'var(--radius)',
  padding: '4px',
  width: 'fit-content',
})

const tabStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '8px 16px',
  fontSize: '14px',
  fontWeight: 500,
  borderRadius: 'calc(var(--radius) - 2px)',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  transition: 'background-color 150ms ease, color 150ms ease',
  outline: 'none',
  whiteSpace: 'nowrap',
  '&:hover': { color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&[data-state="active"]': {
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  },
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

const tabPanelStyles = css({
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--foreground)',
  outline: 'none',
})

export function TabsComponent(handle: Handle<TabsComponentProps>) {
  return () => {
    let { defaultActiveTab, activeTab, onActiveTabChange, disabled, children } = handle.props

    return (
      <Tabs
        defaultActiveTab={defaultActiveTab}
        activeTab={activeTab}
        onActiveTabChange={onActiveTabChange}
        disabled={disabled}
        mix={tabsStyles}
      >
        {children}
      </Tabs>
    )
  }
}

export { Tabs, TabList, Tab, TabPanel }
export { tabListStyles as tabsListStyles }
export { tabStyles as tabsTabStyles }
export { tabPanelStyles as tabsPanelStyles }
