"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Battery } from "@/components/ui/battery";
import { StatusPage } from "@/components/ui/status-page";

/** Long enough to see the clamp grip before the answer. */
const MIN_TEST_MS = 900;
const TEST_TIMEOUT_MS = 8000;
/** Lets the cells fill before the page changes. */
const RELOAD_DELAY_MS = 1100;

type Status = "offline" | "checking" | "failed" | "online";

interface OfflineScreenProps {
  home: string;
  labels: {
    title: string;
    description: string;
    retry: string;
    checking: string;
    failed: string;
    online: string;
  };
  callButton: React.ReactNode;
  children: React.ReactNode;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** HEAD requests skip the service worker, so only the real network can answer. */
const reachesNetwork = async () => {
  try {
    const response = await fetch("/manifest.json", {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(TEST_TIMEOUT_MS),
    });
    return response.ok;
  } catch {
    return false;
  }
};

export const OfflineScreen = ({ home, labels, callButton, children }: OfflineScreenProps) => {
  const [status, setStatus] = useState<Status>("offline");
  const busy = useRef(false);

  const check = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setStatus("checking");
    const [online] = await Promise.all([reachesNetwork(), wait(MIN_TEST_MS)]);

    if (!online) {
      busy.current = false;
      setStatus("failed");
      return;
    }

    setStatus("online");
    await wait(RELOAD_DELAY_MS);
    // Shown in place of another page, a reload opens the page that was asked for.
    if (window.location.pathname.endsWith("/offline")) window.location.replace(home);
    else window.location.reload();
  }, [home]);

  useEffect(() => {
    window.addEventListener("online", check);
    return () => window.removeEventListener("online", check);
  }, [check]);

  const message = {
    offline: "",
    checking: labels.checking,
    failed: labels.failed,
    online: labels.online,
  }[status];
  const battery = { offline: "flat", checking: "testing", failed: "flat", online: "charged" } as const;

  return (
    <StatusPage
      title={labels.title}
      description={labels.description}
      art={<Battery state={battery[status]} />}
      actions={
        <>
          <button
            type="button"
            onClick={check}
            aria-disabled={status === "checking" || status === "online"}
            className="btn btn-primary px-7 text-lg"
          >
            <RefreshCw className="h-5 w-5" aria-hidden />
            {labels.retry}
          </button>
          {callButton}
          <p role="status" className="min-h-6 font-semibold text-navy sm:w-full">
            {message}
          </p>
        </>
      }
    >
      {children}
    </StatusPage>
  );
};
