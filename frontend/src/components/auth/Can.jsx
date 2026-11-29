import { usePermissions } from "../../hooks/usePermissions";

/**
 * Renders its content only when the authenticated user has the permission.
 *
 * @type {import("react").FC<{
 *   resource: string;
 *   action: string;
 *   children?: import("react").ReactNode;
 *   fallback?: import("react").ReactNode;
 * }>}
 */
export function Can({ resource, action, children, fallback = null }) {
  const { hasPermission } = usePermissions();

  return hasPermission(resource, action) ? children : fallback;
}
