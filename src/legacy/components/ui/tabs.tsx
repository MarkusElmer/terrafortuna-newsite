import * as React from 'react'
import { cn } from '@/lib/utils'

// Statische Tabs: alle Inhalte werden gerendert, src/scripts/site.ts schaltet um.
const TabsCtx = React.createContext<{ value: string; id: string }>({ value: '', id: 't' })

function Tabs({ className, defaultValue, value, children, ...props }: React.ComponentProps<'div'> & { defaultValue?: string; value?: string; onValueChange?: (v: string) => void }) {
  const id = React.useId().replace(/:/g, '')
  const { onValueChange: _o, ...rest } = props as typeof props & { onValueChange?: unknown }
  return (
    <TabsCtx.Provider value={{ value: value ?? defaultValue ?? '', id }}>
      <div data-slot="tabs" data-tabs="" className={cn('flex flex-col gap-2', className)} {...rest}>{children}</div>
    </TabsCtx.Provider>
  )
}

function TabsList({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div role="tablist" data-slot="tabs-list" className={cn('bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]', className)} {...props} />
  )
}

function TabsTrigger({ className, value, ...props }: React.ComponentProps<'button'> & { value: string }) {
  const ctx = React.useContext(TabsCtx)
  const active = ctx.value === value
  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.id}-tab-${value}`}
      aria-controls={`${ctx.id}-panel-${value}`}
      aria-selected={active}
      data-state={active ? 'active' : 'inactive'}
      data-value={value}
      data-slot="tabs-trigger"
      className={cn(
        "data-[state=active]:bg-background focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, value, ...props }: React.ComponentProps<'div'> & { value: string }) {
  const ctx = React.useContext(TabsCtx)
  const active = ctx.value === value
  return (
    <div
      role="tabpanel"
      id={`${ctx.id}-panel-${value}`}
      aria-labelledby={`${ctx.id}-tab-${value}`}
      data-state={active ? 'active' : 'inactive'}
      data-value={value}
      hidden={!active}
      data-slot="tabs-content"
      className={cn('flex-1 outline-none', className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
