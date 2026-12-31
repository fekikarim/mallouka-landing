"use client";

import { RefreshCw } from "lucide-react";

export const RetryButton = ({ label }: { label: string }) => (
  <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
    <RefreshCw className="h-5 w-5" aria-hidden />
    {label}
  </button>
);
