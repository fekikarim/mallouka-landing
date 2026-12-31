"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

const RECONNECTED_MESSAGE_MS = 3500;
const LOCAL_HOSTS = ["localhost", "127.0.0.1"];

interface NetworkStatusProps {
  labels: { offlineTitle: string; offlineText: string; onlineTitle: string };
}

/** Registers the service worker and reports when the connection drops or returns. */
export const NetworkStatus = ({ labels }: NetworkStatusProps) => {
  const [status, setStatus] = useState<"idle" | "offline" | "reconnected">("idle");

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (LOCAL_HOSTS.includes(window.location.hostname)) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => registrations.forEach((item) => item.unregister()));
      return;
    }

    // Offline support is optional: the site works the same if this fails.
    navigator.serviceWorker.register("/service-worker.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!navigator.onLine) setStatus("offline");

    const onOffline = () => setStatus("offline");
    const onOnline = () => setStatus("reconnected");
    window.addEventListener("offline", onOffline);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
    };
  }, []);

  useEffect(() => {
    if (status !== "reconnected") return;
    const timer = setTimeout(() => setStatus("idle"), RECONNECTED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const isOffline = status === "offline";
  const Icon = isOffline ? WifiOff : Wifi;

  return (
    <div role="status" className="network-toast fixed inset-x-4 bottom-24 z-50 sm:start-auto sm:end-6 md:bottom-6">
      {status !== "idle" && (
        <div className="flex items-center gap-3 rounded border-s-4 border-stripe bg-navy px-4 py-3 text-white">
          <Icon className="h-5 w-5 shrink-0" aria-hidden />
          <p>
            <strong className="block">{isOffline ? labels.offlineTitle : labels.onlineTitle}</strong>
            {isOffline && <span className="text-sm">{labels.offlineText}</span>}
          </p>
        </div>
      )}
    </div>
  );
};
