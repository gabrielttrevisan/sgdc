/**
 * Centralized permission checks.
 *
 * The permission map is supplied by the backend as part of the authenticated
 * user data. No role or resource/action combination is hard-coded here: this
 * module only interprets the map and applies the fail-closed rule.
 */

/**
 * UI action type -> backend action name.
 * Actions not listed here are checked using their own type.
 */
const ACTION_ALIASES = {
  show: "view",
  view: "view",
  create: "create",
  edit: "edit",
  delete: "delete",
  deactivate: "delete",
  cancel: "delete",
  restore: "restore",
  reset: "reset",
  pay: "pay",
  extend: "extend",
};

/**
 * Actions whose backend permission belongs to another resource.
 * The values mirror the permission checks already used by the API.
 */
const ACTION_PERMISSIONS = {
  donate: { resource: "donation", action: "create" },
  attendance: { resource: "attendance", action: "edit" },
};

/**
 * @param {unknown} permissions
 * @param {string} resource
 * @param {string} action
 * @returns {boolean}
 */
export function hasPermission(permissions, resource, action) {
  if (
    !permissions ||
    typeof permissions !== "object" ||
    Array.isArray(permissions) ||
    typeof resource !== "string" ||
    typeof action !== "string"
  )
    return false;

  const actions = permissions[resource];

  return Array.isArray(actions) && actions.includes(action);
}

/**
 * @param {unknown} permissions
 * @param {string} resource
 * @returns {boolean}
 */
export function canAccessResource(permissions, resource) {
  if (
    !permissions ||
    typeof permissions !== "object" ||
    Array.isArray(permissions) ||
    typeof resource !== "string"
  )
    return false;

  const actions = permissions[resource];

  return Array.isArray(actions) && actions.length > 0;
}

/**
 * Resolves which backend permission an UI action requires.
 *
 * An action config may declare an explicit `permission` when the UI action
 * maps to another resource or to an action name that differs from the action
 * type (for example, "donate" maps to donation.create).
 *
 * @param {{ type?: string; permission?: { resource: string; action: string } }} actionConfig
 * @param {string} [resource]
 * @returns {{ resource: string; action: string } | null}
 */
export function resolvePermission(actionConfig, resource) {
  const explicit = actionConfig?.permission;

  if (
    explicit &&
    typeof explicit.resource === "string" &&
    typeof explicit.action === "string"
  )
    return { resource: explicit.resource, action: explicit.action };

  if (typeof actionConfig?.type !== "string") return null;

  const actionPermission = ACTION_PERMISSIONS[actionConfig.type];

  if (actionPermission) return { ...actionPermission };

  if (typeof resource !== "string") return null;

  return {
    resource,
    action: ACTION_ALIASES[actionConfig.type] ?? actionConfig.type,
  };
}

/**
 * @template {{ type?: string; permission?: { resource: string; action: string } }} T
 * @param {T[] | undefined} actions
 * @param {string} [resource]
 * @param {unknown} permissions
 * @returns {T[] | undefined}
 */
export function filterPermittedActions(actions, resource, permissions) {
  if (!actions) return actions;

  return actions.filter((actionConfig) => {
    const permission = resolvePermission(actionConfig, resource);

    return (
      permission !== null &&
      hasPermission(permissions, permission.resource, permission.action)
    );
  });
}
