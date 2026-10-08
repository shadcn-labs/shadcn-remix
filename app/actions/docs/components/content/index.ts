import type { ComponentDoc } from '../catalog.ts'

import accordionDoc from './accordion.ts'
import alertDoc from './alert.ts'
import avatarDoc from './avatar.ts'
import badgeDoc from './badge.ts'
import breadcrumbDoc from './breadcrumb.ts'
import buttonDoc from './button.ts'
import cardDoc from './card.ts'
import checkboxDoc from './checkbox.ts'
import comboboxDoc from './combobox.ts'
import contextMenuDoc from './context-menu.ts'
import dialogDoc from './dialog.ts'
import dropdownMenuDoc from './dropdown-menu.ts'
import emptyDoc from './empty.ts'
import fieldDoc from './field.ts'
import hoverCardDoc from './hover-card.ts'
import inputDoc from './input.ts'
import inputGroupDoc from './input-group.ts'
import itemDoc from './item.ts'
import kbdDoc from './kbd.ts'
import labelDoc from './label.ts'
import popoverDoc from './popover.ts'
import progressDoc from './progress.ts'
import radioGroupDoc from './radio-group.ts'
import selectDoc from './select.ts'
import separatorDoc from './separator.ts'
import sheetDoc from './sheet.ts'
import sidebarDoc from './sidebar.ts'
import skeletonDoc from './skeleton.ts'
import spinnerDoc from './spinner.ts'
import switchDoc from './switch.ts'
import tableDoc from './table.ts'
import tabsDoc from './tabs.ts'
import textareaDoc from './textarea.ts'
import toggleDoc from './toggle.ts'
import toggleGroupDoc from './toggle-group.ts'
import tooltipDoc from './tooltip.ts'

/** Every documented component, alphabetical (the order of the docs sidebar). */
export const componentDocs: ComponentDoc[] = [
  accordionDoc,
  alertDoc,
  avatarDoc,
  badgeDoc,
  breadcrumbDoc,
  buttonDoc,
  cardDoc,
  checkboxDoc,
  comboboxDoc,
  contextMenuDoc,
  dialogDoc,
  dropdownMenuDoc,
  emptyDoc,
  fieldDoc,
  hoverCardDoc,
  inputDoc,
  inputGroupDoc,
  itemDoc,
  kbdDoc,
  labelDoc,
  popoverDoc,
  progressDoc,
  radioGroupDoc,
  selectDoc,
  separatorDoc,
  sheetDoc,
  sidebarDoc,
  skeletonDoc,
  spinnerDoc,
  switchDoc,
  tableDoc,
  tabsDoc,
  textareaDoc,
  toggleDoc,
  toggleGroupDoc,
  tooltipDoc,
]

export function findComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug)
}
