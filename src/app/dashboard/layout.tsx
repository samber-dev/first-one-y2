"use client"

import React from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {AppSidebar, SidebarComponentProps} from "@/components/ui/sidebar1"
// import React from "react";
// import { usePathname } from "next/navigation";

export default function DashboardLayout({
    children,
    settings,
    users,
    products,
    className
}:{
    children: React.ReactNode,
    settings: React.ReactNode,
    users: React.ReactNode,
    products: React.ReactNode
    className: SidebarComponentProps
    
}) {


    const pathname = usePathname();

  return (
    <div>
        {/* <div>
            {children}
        </div>
        <div>
            {settings}
            {users}
            {products}
        </div> */}
        <SidebarProvider className={cn(className)}>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Overview</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{pathname}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
          {children}
          {settings}
          {users}
          {products}
        </div>
      </SidebarInset>
    </SidebarProvider>
    </div>
  )
}