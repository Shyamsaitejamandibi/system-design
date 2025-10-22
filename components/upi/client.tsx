"use client";

import { User } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dispatch, SetStateAction } from "react";
import { Label } from "../ui/label";
import { UpiHandleMap } from "@/lib/banks";

export default function UpiClient({
  upiHandle,
  setUpiHandle,
}: {
  upiHandle: keyof (typeof UpiHandleMap)[number];
  setUpiHandle: Dispatch<SetStateAction<keyof (typeof UpiHandleMap)[number]>>;
}) {
  console.log(upiHandle);
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <User className="w-10 h-10 cursor-pointer p-2" />
      </DrawerTrigger>
      <DrawerContent>
        <div className="h-full w-full">
          <DrawerHeader>
            <DrawerTitle>Right Drawer</DrawerTitle>
            <DrawerDescription>
              This drawer slides in from the right.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4">
            <div className="*:not-first:mt-2">
              <Label>UPI Handle</Label>

              <div className="flex rounded-md shadow-xs">
                <span className="inline-flex items-center rounded-s-md text-black border border-input bg-background px-3 text-sm">
                  {"@"}
                </span>
                <Select
                  value={upiHandle}
                  onValueChange={(value) =>
                    setUpiHandle(value as keyof (typeof UpiHandleMap)[number])
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="axis">Axis Bank</SelectItem>
                    <SelectItem value="icici">ICICI Bank</SelectItem>
                    <SelectItem value="hdfc">HDFC Bank</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button>Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
