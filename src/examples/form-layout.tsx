import React, { useState } from "react";
import { Grid, Block, Divider } from "@pretty-poly/react";
import type { BlockConfig } from "@pretty-poly/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Save,
  Eye,
  FileText,
  Settings,
  Building
} from "lucide-react";

const formLayout: BlockConfig[] = [
  // Root container
  {
    id: "root",
    type: "group",
    direction: "row",
    order: 0,
  },
  // Main form area
  {
    id: "form-main",
    type: "block",
    defaultSize: 1,
    sizeUnit: "fr",
    dividerPosition: "end",
    parentId: "root",
    order: 0,
  },
  // Preview sidebar
  {
    id: "form-preview",
    type: "block",
    defaultSize: 400,
    minSize: 350,
    maxSize: 500,
    sizeUnit: "px",
    collapsible: true,
    collapseAt: 380,
    collapseTo: 60,
    parentId: "root",
    order: 1,
  },
];

const FormLayoutExample: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    country: "",
    city: "",
    address: "",
    bio: "",
    plan: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="h-screen bg-slate-50">
      <Grid
        defaultLayout={formLayout}
        persist="localStorage"
        persistKey="form-layout"
      >
        {/* Main Form Content */}
        <Block id="form-main" className="bg-white flex flex-col">
          {/* Form Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">User Profile Form</h1>
                <p className="text-sm text-slate-500">Create and manage user profiles</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button size="sm">
                <Save className="w-4 h-4 mr-2" />
                Save Form
              </Button>
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-2xl mx-auto space-y-6">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="contact">Contact</TabsTrigger>
                <TabsTrigger value="company">Company</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Personal Information
                    </CardTitle>
                    <CardDescription>
                      Basic personal details and identification
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">First Name</label>
                        <Input
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Last Name</label>
                        <Input
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Biography</label>
                      <Textarea
                        placeholder="Tell us about yourself..."
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contact" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Contact Information
                    </CardTitle>
                    <CardDescription>
                      How can we reach you?
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email Address</label>
                      <Input
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone Number</label>
                      <Input
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Country</label>
                        <Select value={formData.country} onValueChange={(value) => handleInputChange("country", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="us">United States</SelectItem>
                            <SelectItem value="ca">Canada</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="de">Germany</SelectItem>
                            <SelectItem value="fr">France</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">City</label>
                        <Input
                          placeholder="Enter city"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Address</label>
                      <Textarea
                        placeholder="Enter full address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="company" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      Company Information
                    </CardTitle>
                    <CardDescription>
                      Professional details and organization
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Company Name</label>
                      <Input
                        placeholder="Enter company name"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Job Role</label>
                      <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="developer">Developer</SelectItem>
                          <SelectItem value="designer">Designer</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="executive">Executive</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Preferences
                    </CardTitle>
                    <CardDescription>
                      Customize your experience
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Subscription Plan</label>
                      <Select value={formData.plan} onValueChange={(value) => handleInputChange("plan", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a plan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free">Free Plan</SelectItem>
                          <SelectItem value="pro">Pro Plan - $19/month</SelectItem>
                          <SelectItem value="enterprise">Enterprise - $99/month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="pt-4 border-t">
                      <Button className="w-full">
                        <Save className="w-4 h-4 mr-2" />
                        Save All Changes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          </div>
        </Block>

        {/* Divider between form and preview */}
        <Divider />

        {/* Live Preview Sidebar */}
        <Block id="form-preview" className="bg-white border-l border-slate-200 p-6">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Live Preview</h3>
              <p className="text-sm text-slate-500">
                See how your profile will look as you fill out the form
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-lg">
                      {formData.firstName?.[0]?.toUpperCase() || "?"}
                      {formData.lastName?.[0]?.toUpperCase() || ""}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold">
                      {formData.firstName || formData.lastName
                        ? `${formData.firstName} ${formData.lastName}`.trim()
                        : "Your Name"}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {formData.role || "Role not specified"}
                    </p>
                    {formData.company && (
                      <p className="text-sm text-slate-500">
                        {formData.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  {formData.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-slate-400" />
                      {formData.email}
                    </div>
                  )}

                  {formData.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-slate-400" />
                      {formData.phone}
                    </div>
                  )}

                  {(formData.city || formData.country) && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {[formData.city, formData.country].filter(Boolean).join(", ")}
                    </div>
                  )}

                  {formData.plan && (
                    <div className="pt-4 border-t">
                      <Badge variant="outline">
                        <CreditCard className="w-3 h-3 mr-1" />
                        {formData.plan.charAt(0).toUpperCase() + formData.plan.slice(1)} Plan
                      </Badge>
                    </div>
                  )}
                </div>

                {formData.bio && (
                  <div className="mt-6 pt-4 border-t">
                    <h5 className="font-medium mb-2">Bio</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {formData.bio}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Form Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Completion</span>
                    <span>
                      {Math.round(
                        (Object.values(formData).filter(Boolean).length / Object.keys(formData).length) * 100
                      )}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(Object.values(formData).filter(Boolean).length / Object.keys(formData).length) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Block>
      </Grid>
    </div>
  );
};

export default FormLayoutExample;