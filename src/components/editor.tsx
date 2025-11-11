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
  const [fontSize, setFontSize] = useState(14);
  const [fontFamily, setFontFamily] = useState("font-body");
  const [text, setText] = useState(
    "Піскун О.О. КНТ-124м\nПростий текстовий редактор\nЛабораторна работа №2 з дисципліни: \"Керування ресурсами в інженерії програмного забезпечення\nмобільних систем\"\nПеревірив: Степаненко О.О."
  );

  const increaseSize = () => setFontSize((prev) => Math.min(32, prev + 1));
  const decreaseSize = () => setFontSize((prev) => Math.max(10, prev - 1));

  return (
    <Card className="w-full shadow-2xl shadow-primary/10">
      <CardHeader className="p-3 border-b">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <Label htmlFor="font-family-selector" className="text-xs font-medium shrink-0">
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
                <div key={option.value} className="flex items-center space-x-1.5">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className={cn("cursor-pointer text-xs", option.value)}>
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          
          <Separator orientation="vertical" className="h-6 hidden sm:block" />

          <div className="flex flex-col items-center gap-1">
            <Label className="text-xs font-medium">Size</Label>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                onClick={decreaseSize}
                className="h-7 w-7 active:scale-95 transition-transform"
                aria-label="Decrease font size"
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="w-8 text-center text-xs font-semibold tabular-nums">
                {fontSize}px
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={increaseSize}
                className="h-7 w-7 active:scale-95 transition-transform"
                aria-label="Increase font size"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={cn(
            "w-full h-[65vh] min-h-[300px] resize-none border-0 rounded-t-none focus-visible:ring-0 focus-visible:ring-offset-0 p-3 sm:p-4 text-sm",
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
