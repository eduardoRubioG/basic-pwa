import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/second')({
  component: SecondPage,
});

function SecondPage() {
  return <div className="p-4" />;
}
