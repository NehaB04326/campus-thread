"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: React.ReactNode
    isActive?: boolean
    disabled?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const pathname = usePathname()

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-xs tracking-widest font-black uppercase text-muted-foreground/50 mb-2">MENU</SidebarGroupLabel>
      <SidebarMenu className="gap-2">
        {items.map((item) => {
          const isItemActive = !item.disabled && (pathname === item.url || pathname.startsWith(item.url + "/"))
          
          return (
            <Collapsible key={item.title} asChild defaultOpen={isItemActive}>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  tooltip={item.title}
                  isActive={isItemActive}
                  disabled={item.disabled}
                  className={`h-11 rounded-full transition-all ${
                    item.disabled 
                      ? "opacity-50 cursor-not-allowed select-none hover:bg-transparent text-muted-foreground" 
                      : isItemActive 
                        ? "!bg-primary/10 !text-primary !font-bold" 
                        : "text-muted-foreground font-semibold !hover:bg-muted/20 hover:text-foreground"
                  }`}
                >
                  {item.disabled ? (
                    <div className="flex items-center w-full gap-2 cursor-not-allowed">
                      {item.icon}
                      <span className="flex-1 text-left">{item.title}</span>
                      <span className="text-[10px] text-muted-foreground/60 mr-1">🔒</span>
                    </div>
                  ) : (
                    <Link href={item.url}>
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  )}
                </SidebarMenuButton>
                {item.items?.length && !item.disabled ? (
                  <>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuAction className="data-[state=open]:rotate-90">
                        <ChevronRightIcon />
                        <span className="sr-only">Toggle</span>
                      </SidebarMenuAction>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items?.map((subItem) => {
                          const isSubActive = pathname === subItem.url
                          return (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild isActive={isSubActive}>
                                <Link href={subItem.url} className={isSubActive ? "font-bold text-primary" : ""}>
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </>
                ) : null}
              </SidebarMenuItem>
            </Collapsible>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
