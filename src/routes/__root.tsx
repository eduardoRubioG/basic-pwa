import { createRootRoute, Link, Outlet } from '@tanstack/react-router';

const tabs = [
  { to: '/', label: 'Home' },
  { to: '/second', label: 'Second' },
  { to: '/third', label: 'Third' },
] as const;

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="flex h-dvh flex-col">
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <nav className="flex border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] dark:border-gray-800 dark:bg-gray-950">
        {tabs.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            className="flex-1 py-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400"
            activeProps={{
              className:
                'flex-1 py-3 text-center text-sm font-medium text-blue-600 dark:text-blue-400',
            }}
            activeOptions={{ exact: true }}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
