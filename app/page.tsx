"use client";

import UpiClient from "@/components/upi/client";
import Banking from "@/components/upi/banking";
import { Dispatch, SetStateAction, useState } from "react";
import { UpiHandleMap } from "@/lib/banks";

export default function Home() {
  const [upiHandle, setUpiHandle] =
    useState<keyof (typeof UpiHandleMap)[number]>();
  console.log(upiHandle);
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex items-center justify-between gap-8 max-w-5xl mx-auto border-2 border-red-500">
        <UpiClient
          upiHandle={upiHandle as keyof (typeof UpiHandleMap)[number]}
          setUpiHandle={
            setUpiHandle as Dispatch<
              SetStateAction<keyof (typeof UpiHandleMap)[number]>
            >
          }
        />

        <Banking />
      </div>
    </div>
  );
}
