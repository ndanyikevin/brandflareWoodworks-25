import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "sonner";
import "../../app/globals.css"
import Navbar from "@/components/NavBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <SidebarProvider>
          <AppSidebar className="border-r" />
          <SidebarInset className="w-full">
            {/* 👇 Your global dashboard navbar will appear here, not overridden */}
            <Navbar />
            {children}
          </SidebarInset>
          <Toaster />
        </SidebarProvider>
      </body>
    </html>
    
  );
}
