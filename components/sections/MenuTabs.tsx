"use client";

import { useState, type ReactNode } from "react";
import styles from "./Menu.module.css";

type Props = {
  tabs: { id: string; name: string }[];
  /** One rendered panel per tab, in the same order */
  panels: ReactNode[];
  allLabel?: string;
};

/** Category filter for the menu page. Panels are rendered on the server. */
export function MenuTabs({ tabs, panels, allLabel = "All" }: Props) {
  const [active, setActive] = useState<string>("all");
  const options = [{ id: "all", name: allLabel }, ...tabs];

  return (
    <>
      <div className={styles.tabBar}>
        <div className={`container ${styles.tabs}`} role="tablist" aria-label="Menu categories">
          {options.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              className={styles.tab}
              onClick={() => setActive(tab.id)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      <div className="container">
        {tabs.map((tab, i) => (
          <div
            key={tab.id}
            role="tabpanel"
            aria-labelledby={active === "all" ? undefined : `tab-${tab.id}`}
            hidden={active !== "all" && active !== tab.id}
          >
            {panels[i]}
          </div>
        ))}
      </div>
    </>
  );
}
