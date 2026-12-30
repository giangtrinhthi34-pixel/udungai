import { Link } from "@tanstack/react-router";

export function PortfolioPdfLink({ className }: { className?: string }) {
  return (
    <Link to="/ban-in" className={className}>
      Bản PDF của portfolio
    </Link>
  );
}
