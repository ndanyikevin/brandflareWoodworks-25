import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <>
      {/* Header with Breadcrumb */}
      <header className="flex h-14 items-center gap-2 border-b px-4">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem>
              <BreadcrumbPage>Home</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      {/* Main Dashboard Content */}
      <div className="p-4 space-y-6">
        {/* Key Metrics / Overview Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Total Invoices</CardTitle>
            </CardHeader>
            <CardContent>120</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Paid</CardTitle>
            </CardHeader>
            <CardContent>80</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Unpaid</CardTitle>
            </CardHeader>
            <CardContent>30</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Outstanding Amount</CardTitle>
            </CardHeader>
            <CardContent>$12,500</CardContent>
          </Card>
        </div>

        {/* Charts / Reports Section */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="aspect-video">
            <CardHeader>
              <CardTitle>Revenue Over Time</CardTitle>
            </CardHeader>
            <CardContent className="h-full bg-muted/50 rounded-xl" />
          </Card>
          <Card className="aspect-video">
            <CardHeader>
              <CardTitle>Invoice Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-full bg-muted/50 rounded-xl" />
          </Card>
        </div>

        {/* Recent Invoices Table Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent className="h-[60vh] bg-muted/50 rounded-xl" />
        </Card>

        {/* Quick Actions / Shortcuts */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="aspect-video flex items-center justify-center bg-green-200">
            <CardContent>Create New Invoice</CardContent>
          </Card>
          <Card className="aspect-video flex items-center justify-center bg-blue-200">
            <CardContent>Send Payment Reminder</CardContent>
          </Card>
          <Card className="aspect-video flex items-center justify-center bg-yellow-200">
            <CardContent>Generate Report</CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
