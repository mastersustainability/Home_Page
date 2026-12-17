import { Navigate, Outlet, useLocation } from "react-router";
import { LoaderCircle } from "lucide-react";
import { useFacilitatorAuth } from "../lib/facilitatorAuth";

/**
 * Protects Facilitator Resource Portal routes.
 * Redirects unauthenticated visitors to /facilitator/login and preserves the intended path.
 */
export default function FacilitatorGuard() {
  const { user, checking } = useFacilitatorAuth();
  const location = useLocation();

  if (checking) {
    return (
      <section className="container-page flex min-h-[55vh] flex-col items-center justify-center gap-3 py-20 text-center">
        <LoaderCircle className="size-6 animate-spin text-forest" strokeWidth={1.75} aria-hidden />
        <p className="text-sm text-charcoal-muted">Verifying facilitator session…</p>
      </section>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/facilitator/login"
        replace
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
      />
    );
  }

  return <Outlet />;
}
