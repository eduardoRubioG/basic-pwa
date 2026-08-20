import { createPortal } from 'react-dom';
import { useRegisterSW } from 'virtual:pwa-register/react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// How often to poll the server for a new service worker while the app is open.
const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

/**
 * Shows a prompt when a new service worker has been installed and is
 * waiting to activate. This is intentionally unstyled/minimal beyond the
 * base shadcn Card + Button primitives — restyle freely per app (position,
 * colors, copy, animation) without touching the update logic below.
 */
export function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(registration) {
      if (registration) {
        setInterval(() => {
          registration.update();
        }, UPDATE_CHECK_INTERVAL_MS);
      }
    },
  });

  if (!needRefresh) return null;

  return createPortal(
    // Positioning: fixed to the bottom of the viewport, above safe-area insets.
    // Adjust `bottom`/placement to fit your app's layout (e.g. above a tab bar).
    <div
      role="alert"
      aria-live="polite"
      className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+1rem)] z-50 mx-auto max-w-sm"
    >
      <Card className="flex flex-row items-center gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">Update available</p>
          <p className="text-muted-foreground text-xs">Reload to get the latest version.</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setNeedRefresh(false)}>
            Later
          </Button>
          <Button size="sm" onClick={() => updateServiceWorker(true)}>
            Update
          </Button>
        </div>
      </Card>
    </div>,
    document.body
  );
}
