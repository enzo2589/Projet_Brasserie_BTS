import type { TabKey } from "../domain/types";

type TabsProps = {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
};

export function Tabs({ activeTab, onChange }: TabsProps) {
  return (
    <nav className="tabs">
      <button type="button" onClick={() => onChange("stocks")} className={activeTab === "stocks" ? "active" : ""}>
        Stocks
      </button>
      <button type="button" onClick={() => onChange("types")} className={activeTab === "types" ? "active" : ""}>
        Types produits
      </button>
      <button type="button" onClick={() => onChange("formats")} className={activeTab === "formats" ? "active" : ""}>
        Formats
      </button>
    </nav>
  );
}

