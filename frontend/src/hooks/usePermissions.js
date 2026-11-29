import { useAuth } from "../store/Auth.store";
import {
  canAccessResource,
  filterPermittedActions,
  hasPermission,
} from "../lib/authorization/permissions";

/**
 * Provides the permissions of the authenticated user.
 * Permissions are read from the signed-in user payload delivered by the API,
 * so they are available as soon as the session is available (no temporary
 * rendering of protected actions while data is loading).
 */
export function usePermissions() {
  const user = useAuth();
  const permissions = user?.permissions;

  return {
    permissions,
    isReady: Boolean(user),
    hasPermission: (resource, action) =>
      hasPermission(permissions, resource, action),
    canAccessResource: (resource) => canAccessResource(permissions, resource),
    filterActions: (actions, resource) =>
      filterPermittedActions(actions, resource, permissions),
  };
}
