import React, { useState } from "react";
import { Grid, Block, BlockGroup, Divider } from "@pretty-poly/react";
import type { BlockConfig } from "@pretty-poly/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Settings,
  Users,
  BarChart3,
  DollarSign,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Bell,
  Search,
} from "lucide-react";

const dashboardLayout: BlockConfig[] = [
  // Root container
  {
    id: "root",
    type: "group",
    direction: "row",
    order: 0,
  },
  // Left sidebar
  {
    id: "sidebar",
    type: "block",
    defaultSize: 280,
    minSize: 250,
    maxSize: 350,
    sizeUnit: "px",
    dividerPosition: "end",
    collapsible: true,
    collapseAt: 300,
    collapseTo: 60,
    parentId: "root",
    order: 0,
  },
  // Main container (vertical layout)
  {
    id: "main-container",
    type: "group",
    direction: "column",
    defaultSize: 1,
    sizeUnit: "fr",
    dividerPosition: "end",
    parentId: "root",
    order: 1,
  },
  // Top section (horizontal layout for charts)
  {
    id: "top-section",
    type: "group",
    direction: "row",
    defaultSize: 2,
    sizeUnit: "fr",
    dividerPosition: "end",
    parentId: "main-container",
    order: 0,
  },
  // Main dashboard content (left side of top section)
  {
    id: "main",
    type: "block",
    defaultSize: 2,
    sizeUnit: "fr",
    dividerPosition: "end",
    parentId: "top-section",
    order: 0,
  },
  // Analytics panel (right side of top section)
  {
    id: "analytics",
    type: "block",
    defaultSize: 1,
    sizeUnit: "fr",
    parentId: "top-section",
    order: 1,
  },
  // Bottom group (for structural consistency)
  {
    id: "bottom-group",
    type: "group",
    direction: "row",
    defaultSize: 1,
    sizeUnit: "fr",
    parentId: "main-container",
    order: 1,
  },
  // Bottom section (full width)
  {
    id: "bottom-section",
    type: "block",
    defaultSize: 1,
    sizeUnit: "fr",
    parentId: "bottom-group",
    order: 0,
  },
  // Right activity panel
  {
    id: "activity",
    type: "block",
    defaultSize: 320,
    minSize: 280,
    maxSize: 400,
    sizeUnit: "px",
    parentId: "root",
    order: 2,
  },
];

const ShadcnDashboardExample: React.FC = () => {
  const [notifications] = useState([
    { id: 1, type: "info", message: "New user registered", time: "5m ago" },
    {
      id: 2,
      type: "warning",
      message: "Server CPU usage high",
      time: "15m ago",
    },
    { id: 3, type: "success", message: "Payment received", time: "1h ago" },
  ]);

  const [recentOrders] = useState([
    {
      id: "ORD-001",
      customer: "John Doe",
      amount: "$249.99",
      status: "completed",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      amount: "$129.50",
      status: "pending",
    },
    {
      id: "ORD-003",
      customer: "Bob Johnson",
      amount: "$89.99",
      status: "processing",
    },
    {
      id: "ORD-004",
      customer: "Alice Brown",
      amount: "$349.99",
      status: "completed",
    },
  ]);

  return (
    <div className="h-screen bg-slate-50">
      <Grid defaultLayout={dashboardLayout}>
        {/* Sidebar */}
        <Block id="sidebar" className="bg-white border-r border-slate-200">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-lg">Dashboard</span>
            </div>

            <nav className="space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <Users className="w-4 h-4 mr-2" />
                Customers
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Revenue
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                size="sm"
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </nav>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Upgrade Plan</h4>
              <p className="text-sm text-blue-700 mb-3">
                Get access to advanced features
              </p>
              <Button size="sm" className="w-full">
                Upgrade Now
              </Button>
            </div>
          </div>
        </Block>

        {/* Divider after sidebar */}
        <Divider />

        {/* Main Container (Vertical Layout) */}
        <BlockGroup id="main-container">
          {/* Top Section (Horizontal Layout) */}
          <BlockGroup id="top-section">
            {/* Main Dashboard Content */}
            <Block id="main" className="bg-white flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                <div className="flex items-center gap-4">
                  <h1 className="text-xl font-semibold">Dashboard Overview</h1>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input placeholder="Search..." className="pl-10 w-64" />
                  </div>

                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4" />
                  </Button>

                  <Avatar>
                    <AvatarImage src="" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 overflow-auto">
                <div className="space-y-6">
                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                          Total Revenue
                        </CardTitle>
                        <DollarSign className="w-4 h-4 text-slate-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <div className="flex items-center text-xs text-green-600">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +20.1% from last month
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                          Subscriptions
                        </CardTitle>
                        <Users className="w-4 h-4 text-slate-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+2,350</div>
                        <div className="flex items-center text-xs text-green-600">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +180.1% from last month
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                          Sales
                        </CardTitle>
                        <BarChart3 className="w-4 h-4 text-slate-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+12,234</div>
                        <div className="flex items-center text-xs text-green-600">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +19% from last month
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                          Active Now
                        </CardTitle>
                        <Users className="w-4 h-4 text-slate-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">+573</div>
                        <div className="flex items-center text-xs text-red-600">
                          <TrendingDown className="w-3 h-3 mr-1" />
                          -201 since last hour
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </Block>

            {/* Divider between main and analytics */}
            <Divider />

            {/* Analytics Panel */}
            <Block
              id="analytics"
              className="bg-white border-l border-slate-200 p-6"
            >
              <h3 className="font-semibold mb-4">Analytics</h3>

              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Website Traffic</span>
                          <span>72%</span>
                        </div>
                        <Progress value={72} className="mt-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Mobile App</span>
                          <span>45%</span>
                        </div>
                        <Progress value={45} className="mt-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Social Media</span>
                          <span>23%</span>
                        </div>
                        <Progress value={23} className="mt-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Page Views</span>
                        <span className="font-medium">24,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Unique Visitors</span>
                        <span className="font-medium">3,429</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Bounce Rate</span>
                        <span className="font-medium">23.4%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Block>
          </BlockGroup>

          {/* Divider between top and bottom sections */}
          <Divider />

          {/* Bottom Group - Wrapper for structural consistency */}
          <BlockGroup id="bottom-group">
            {/* Bottom Section - Order Management */}
            <Block id="bottom-section" className="bg-white p-6">
            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Recent Orders</TabsTrigger>
                <TabsTrigger value="analytics">Reports</TabsTrigger>
                <TabsTrigger value="reports">Export</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>
                      You made 265 sales this month.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order</TableHead>
                          <TableHead>Customer</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="w-[100px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentOrders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium">
                              {order.id}
                            </TableCell>
                            <TableCell>{order.customer}</TableCell>
                            <TableCell>{order.amount}</TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  order.status === "completed"
                                    ? "default"
                                    : order.status === "pending"
                                    ? "secondary"
                                    : "destructive"
                                }
                              >
                                {order.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    className="h-8 w-8 p-0"
                                  >
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>
                                    View order
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    Download invoice
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <Card>
                  <CardHeader>
                    <CardTitle>Reports</CardTitle>
                    <CardDescription>
                      Generate and download reports
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button variant="outline">Sales Report</Button>
                      <Button variant="outline">User Report</Button>
                      <Button variant="outline">Analytics Report</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            </Block>
          </BlockGroup>
        </BlockGroup>

        {/* Divider before activity */}
        <Divider />

        {/* Activity Sidebar */}
        <Block id="activity" className="bg-white border-l border-slate-200 p-6">
          <h3 className="font-semibold mb-4">Recent Activity</h3>

          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-slate-50"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900">
                    {notification.message}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {notification.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h4 className="font-medium mb-3">Team Members</h4>
            <div className="space-y-3">
              {[
                { name: "John Doe", role: "Designer", avatar: "JD" },
                { name: "Jane Smith", role: "Developer", avatar: "JS" },
                { name: "Bob Johnson", role: "Manager", avatar: "BJ" },
              ].map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.role}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
              ))}
            </div>
          </div>
        </Block>
      </Grid>
    </div>
  );
};

export default ShadcnDashboardExample;
