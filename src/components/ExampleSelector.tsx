import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import BasicGridExample from "../examples/basic-grid";
import ShadcnDashboardExample from "../examples/shadcn-dashboard";
import FormLayoutExample from "../examples/form-layout";

interface ExampleInfo {
  name: string;
  description: string;
  component: React.ComponentType;
  key: string;
}

const examples: ExampleInfo[] = [
  {
    name: "Basic Grid",
    description: "Simple resizable layout with sidebar and main content area",
    component: BasicGridExample,
    key: "basic-grid",
  },
  {
    name: "Shadcn Dashboard",
    description:
      "Modern dashboard built with shadcn/ui components, tables, charts, and notifications",
    component: ShadcnDashboardExample,
    key: "shadcn-dashboard",
  },
  {
    name: "Form Layout",
    description:
      "Interactive form with live preview, tabbed sections, and comprehensive input validation",
    component: FormLayoutExample,
    key: "form-layout",
  },
];

export default function ExampleSelector() {
  const [selectedExample, setSelectedExample] = useState<string>("");
  const [showSelector, setShowSelector] = useState<boolean>(true);

  // Check URL for example parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const exampleParam = urlParams.get("example");

    if (exampleParam && examples.find((ex) => ex.key === exampleParam)) {
      setSelectedExample(exampleParam);
      setShowSelector(false);
    }
  }, []);

  // Update URL when example changes
  const selectExample = (key: string) => {
    setSelectedExample(key);
    setShowSelector(false);

    // Update URL without page reload
    const newUrl = `${window.location.pathname}?example=${key}`;
    window.history.pushState({}, "", newUrl);
  };

  const goBack = () => {
    setShowSelector(true);
    setSelectedExample("");
    // Remove example parameter from URL
    const newUrl = window.location.pathname;
    window.history.pushState({}, "", newUrl);
  };

  // If an example is selected, show it full page
  if (!showSelector && selectedExample) {
    const currentExample = examples.find((ex) => ex.key === selectedExample);
    if (currentExample) {
      const ExampleComponent = currentExample.component;

      return (
        <div className="h-screen relative">
          {/* Floating back button */}
          <Button
            onClick={goBack}
            className="absolute top-4 right-4 z-50"
            variant="outline"
          >
            Back to Examples
          </Button>
          <ExampleComponent />
        </div>
      );
    }
  }

  // Show example selector
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            PrettyPoly Demo Examples
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Interactive examples showcasing polymorphic grid layouts with shadcn/ui integration.
            Click any example to see it in full-screen mode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example) => (
            <Card
              key={example.key}
              className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
              onClick={() => selectExample(example.key)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{example.name}</CardTitle>
                <CardDescription className="text-sm">
                  {example.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  View Example →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <p className="text-blue-800 text-sm">
                <strong>💡 Pro Tip:</strong> Each example runs in full-page mode. Try
                resizing panels by dragging dividers and double-clicking to
                collapse/expand sections. These examples demonstrate how PrettyPoly
                works seamlessly with shadcn/ui components.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}