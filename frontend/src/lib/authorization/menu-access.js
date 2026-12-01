import { hasPermission } from "./permissions.js";

/**
 * Permission required by each menu path. Mirrors the guards registered in
 * `main.jsx`, so the sidebar never links to a page the user cannot open.
 */
export const MENU_PERMISSIONS = {
  "/": { resource: "dashboard", action: "view" },
  "/produtos-em-estoque": { resource: "product", action: "list" },
  "/arrecadacoes": { resource: "product", action: "create" },
  "/doacoes": { resource: "donation", action: "list" },
  "/descartes": { resource: "discard", action: "list" },
  "/locais-de-armazenamento": { resource: "sala", action: "list" },
  "/produtos": { resource: "product", action: "list" },
  "/metas": { resource: "product", action: "list" },
  "/unidades-de-medida": { resource: "measuring_unit", action: "list" },
  "/beneficiarios": { resource: "beneficiary", action: "list" },
  "/familias": { resource: "family", action: "list" },
  "/atendimentos": { resource: "attendance", action: "list" },
  "/doadores": { resource: "donor", action: "list" },
  "/voluntarios": { resource: "volunteer", action: "list" },
  "/alocacoes": { resource: "volunteer", action: "list" },
  "/tipos-de-alocacao": { resource: "allocation_type", action: "list" },
  "/relatorios/doacoes": { resource: "donation", action: "list" },
  "/relatorios/arrecadacoes": { resource: "product", action: "list" },
  "/relatorios/doacoes-x-arrecadações": [
    { resource: "product", action: "list" },
    { resource: "donation", action: "list" },
  ],
  "/relatorios/metas": { resource: "product", action: "list" },
  "/relatorios/produtos-a-vencer": { resource: "product", action: "list" },
  "/relatorios/descartes": { resource: "discard", action: "list" },
  "/usuarios": { resource: "user", action: "list" },
  "/niveis-de-acesso": { resource: "role", action: "list" },
  "/contas-a-pagar": { resource: "bill", action: "list" },
};

const PROFILE_TITLE = "Você";

/** @param {{title?: string, path?: string}} item @param {unknown} permissions */
export function isMenuItemAllowed(item, permissions) {
  if (item?.title === PROFILE_TITLE)
    return (
      hasPermission(permissions, "user", "edit") ||
      hasPermission(permissions, "user", "view")
    );

  const permission = MENU_PERMISSIONS[item?.path];

  if (Array.isArray(permission))
    return permission.every(({ resource, action }) =>
      hasPermission(permissions, resource, action),
    );

  return permission
    ? hasPermission(permissions, permission.resource, permission.action)
    : true;
}

/** @param {{title?: string, path?: string}} item @param {unknown} permissions @param {number|string|undefined} userId */
export function getMenuItemPath(item, permissions, userId) {
  if (
    item?.title === PROFILE_TITLE &&
    !hasPermission(permissions, "user", "edit") &&
    hasPermission(permissions, "user", "view")
  )
    return `/usuarios/${userId}/visualizar`;

  return item?.path;
}

/**
 * Hides menu items the user cannot open and drops categories left empty.
 * @param {Array<{title?: string, path?: string, subItems?: any[]}>|null|undefined} menuItems
 * @param {unknown} permissions
 */
export function filterVisibleMenuItems(menuItems, permissions) {
  if (!menuItems) return [];

  return menuItems
    .map((menuItem) => {
      if (!menuItem.subItems)
        return isMenuItemAllowed(menuItem, permissions) ? menuItem : null;

      const subItems = menuItem.subItems.filter((item) =>
        isMenuItemAllowed(item, permissions),
      );

      return subItems.length > 0 ? { ...menuItem, subItems } : null;
    })
    .filter(Boolean);
}
