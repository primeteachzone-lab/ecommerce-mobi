import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Warehouse,
  Ticket,
  Settings,
  LogOut,
  FolderTree,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/hooks/useAuth";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "ড্যাশবোর্ড", url: "/admin", icon: LayoutDashboard },
  { title: "প্রোডাক্ট", url: "/admin/products", icon: Package },
  { title: "ক্যাটাগরি", url: "/admin/categories", icon: FolderTree },
  { title: "অর্ডার", url: "/admin/orders", icon: ShoppingCart },
  { title: "ইনভেন্টরি", url: "/admin/inventory", icon: Warehouse },
  { title: "কুপন", url: "/admin/coupons", icon: Ticket },
  { title: "সেটিংস", url: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const { signOut, user } = useAuth();

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-5 py-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sidebar-primary shadow-gold">
                <span className="font-display text-base font-extrabold text-sidebar-primary-foreground">G</span>
              </div>
              <span className="font-display text-base font-extrabold text-sidebar-foreground">
                Gadget<span className="text-sidebar-primary">Gram</span>
              </span>
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/admin"}
                      className="rounded-xl px-3 py-2.5 text-sidebar-foreground/70 transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    >
                      <item.icon className="mr-2.5 h-4 w-4" />
                      <span className="text-sm">{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="rounded-xl bg-sidebar-accent/50 p-3 mb-2">
          <p className="text-[11px] font-medium text-sidebar-foreground/50 truncate">{user?.email}</p>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start rounded-xl text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent" onClick={signOut}>
          <LogOut className="mr-2.5 h-4 w-4" />
          লগআউট
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
