"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const fontOptions = [
  { label: "Inter", value: "font-body" },
  { label: "Serif", value: "font-serif" },
  { label: "Mono", value: "font-mono" },
];

export function Editor() {
  const [fontSize, setFontSize] = useState(16);
  const [fontFamily, setFontFamily] = useState("font-body");
  const [text, setText] = useState(
    "Welcome to TypeForge! Start typing here. You can adjust the font size and family using the controls above."
  );

  const increaseSize = () => setFontSize((prev) => Math.min(48, prev + 2));
  const decreaseSize = () => setFontSize((prev) => Math.max(12, prev - 2));

  return (
    <Card className="w-full shadow-2xl shadow-primary/10">
      <CardHeader className="p-4 border-b">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <Label htmlFor="font-family-selector" className="text-sm font-medium shrink-0">
              Font
            </Label>
            <RadioGroup
              id="font-family-selector"
              value={fontFamily}
              onValueChange={setFontFamily}
              className="flex items-center gap-2"
              aria-label="Font family"
            >
              {fontOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className={cn("cursor-pointer", option.value)}>
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          
          <Separator orientation="vertical" className="h-8 hidden sm:block" />

          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Size</Label>
            <Button
              variant="outline"
              size="icon"
              onClick={decreaseSize}
              className="h-8 w-8 active:scale-95 transition-transform"
              aria-label="Decrease font size"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center text-sm font-semibold tabular-nums">
              {fontSize}px
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={increaseSize}
              className="h-8 w-8 active:scale-95 transition-transform"
              aria-label="Increase font size"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={cn(
            "w-full h-[70vh] min-h-[400px] resize-none border-0 rounded-t-none focus-visible:ring-0 focus-visible:ring-offset-0 p-4 sm:p-6 text-base",
            fontFamily
          )}
          style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
          placeholder="Start writing..."
          aria-label="Text editor"
        />
      </CardContent>
    </Card>
  );
}
