import {
  Tab as RemixTab,
  TabList as RemixTabList,
  TabPanel as RemixTabPanel,
  Tabs as RemixTabs,
} from 'remix/ui/tabs'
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
  transition: 'background-color 150ms ease, color 150ms ease, box-shadow 150ms ease',
  outline: 'none',
  whiteSpace: 'nowrap',
  '&:hover': { color: 'var(--foreground)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&[data-state="active"]': {
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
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
      <RemixTabs
        defaultActiveTab={defaultActiveTab}
        activeTab={activeTab}
        onActiveTabChange={onActiveTabChange}
        disabled={disabled}
        mix={tabsStyles}
      >
        {children}
      </RemixTabs>
    )
  }
}

export function TabList(handle: Handle<{ children?: RemixNode; ariaLabel?: string }>) {
  return () => (
    <RemixTabList aria-label={handle.props.ariaLabel} mix={tabListStyles}>
      {handle.props.children}
    </RemixTabList>
  )
}

export function Tab(handle: Handle<{ children?: RemixNode; name: string; disabled?: boolean }>) {
  return () => (
    <RemixTab name={handle.props.name} disabled={handle.props.disabled} mix={tabStyles}>
      {handle.props.children}
    </RemixTab>
  )
}

export function TabPanel(handle: Handle<{ children?: RemixNode; name: string }>) {
  return () => (
    <RemixTabPanel name={handle.props.name} mix={tabPanelStyles}>
      {handle.props.children}
    </RemixTabPanel>
  )
}

export { tabListStyles as tabsListStyles }
export { tabStyles as tabsTabStyles }
export { tabPanelStyles as tabsPanelStyles }
