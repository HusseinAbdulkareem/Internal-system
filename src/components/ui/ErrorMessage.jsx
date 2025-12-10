import React from "react";
import { AlertTriangle } from "lucide-react";

export default function ErrorMessage({
  message = "حدث خطأ غير متوقع!",
  className = "",
}) {
  return (
    <div
      className={`flex items-center gap-3 p-4 w-[90%] m-auto rounded-lg bg-red-50 border border-red-200 text-red-700 shadow-sm ${className}`}
    >
      <AlertTriangle className="w-6 h-6 text-red-500 " />
      <span className="font-medium text-base">{message}</span>
    </div>
  );
}
