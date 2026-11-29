import { Link, Navigate, useLocation, useParams } from "react-router";
import { usePermissions } from "../../hooks/usePermissions";

/** @type {import("react").FC} */
export function AccessDenied() {
  return (
    <div className="container">
      <main className="content">
        <div className="page-card">
          <h1>Acesso negado</h1>
          <p>Você não possui permissão para acessar esta funcionalidade.</p>
          <Link to="/">Voltar para o início</Link>
        </div>
      </main>
    </div>
  );
}

/**
 * Guards a route with a backend-provided permission.
 *
 * @type {import("react").FC<{
 *   resource: string;
 *   action: string | ((params: Record<string, string | undefined>) => string);
 *   children?: import("react").ReactNode;
 * }>}
 */
export function RequirePermission({ resource, action, children }) {
  const params = useParams();
  const location = useLocation();
  const { isReady, hasPermission } = usePermissions();

  if (!isReady)
    return <Navigate to="/sign-in" state={{ from: location }} replace />;

  const resolvedAction = typeof action === "function" ? action(params) : action;

  if (!hasPermission(resource, resolvedAction)) return <AccessDenied />;

  return children;
}
