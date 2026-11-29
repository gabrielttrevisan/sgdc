import { NavLink, Outlet } from "react-router";
import { useState } from "react";
import { NavSection } from "../nav/section/NavSection.jsx";
import { Nav } from "../nav/Nav.jsx";
import sgdcLogo from "../../assets/sgdc-logo.png";
import { BoxIcon } from "./icon/BoxIcon.jsx";
import { PeopleIcon } from "./icon/PeopleIcon.jsx";
import { authStore, useAuth } from "../../store/Auth.store.js";
import { usePermissions } from "../../hooks/usePermissions.js";
import {
  filterVisibleMenuItems,
  getMenuItemPath,
} from "../../lib/authorization/menu-access.js";
import { GraphIcon } from "./icon/GraphIcon.jsx";
import { FilePlotIcon } from "./icon/FilePlotIcon.jsx";
import { HouseIcon } from "./icon/HouseIcon.jsx";
import { UserControls } from "./UserControls.jsx";

import "./Layout.css";

/**
 * @typedef {Object} LayoutProps
 * @prop {import("react").ReactNode} children
 */

const MENU_ICON = {
  dashboard: GraphIcon,
  box: BoxIcon,
  people: PeopleIcon,
  file: FilePlotIcon,
  house: HouseIcon,
};

/** @type {import("react").FC<LayoutProps>} */
export const Layout = () => {
  const [menuItems] = useState(() => authStore.menu);
  const user = useAuth();
  const { permissions } = usePermissions();

  const visibleMenuItems = filterVisibleMenuItems(menuItems, permissions);

  return (
    <>
      <div className="sgdc-layout">
        <aside>
          <div className="scdc-layout__img-wrapper">
            <img src={sgdcLogo} alt="SGDC" className="sgdc-logo" />
          </div>

          <Nav>
            {visibleMenuItems?.map((menuItem) => {
              const Icon = MENU_ICON[menuItem.icon];

              return (
                <NavSection
                  title={menuItem.title}
                  id={menuItem.id}
                  key={menuItem.id}
                  icon={Icon ? <Icon /> : undefined}
                  to={getMenuItemPath(menuItem, permissions, user?.id)}
                >
                  {menuItem.subItems?.map((subItem) => {
                    return (
                      <NavLink
                        key={`${menuItem.id}-${subItem.id}`}
                        to={getMenuItemPath(subItem, permissions, user?.id)}
                      >
                        {subItem.title}
                      </NavLink>
                    );
                  })}
                </NavSection>
              );
            })}
          </Nav>

          <UserControls />
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
};
