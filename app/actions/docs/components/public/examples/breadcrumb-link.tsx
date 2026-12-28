import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink as BreadcrumbAnchor,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#app/ui/breadcrumb.tsx'

export function BreadcrumbLink() {
  return () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbAnchor href="/">Home</BreadcrumbAnchor>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbAnchor href="/docs/components">Components</BreadcrumbAnchor>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
