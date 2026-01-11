import "./Tabs.css";

const TAB_ITEMS = [
  { key: "all", label: "All" },
  { key: "trending", label: "Trending" },
  { key: "popular", label: "Popular" },
  { key: "latest", label: "Latest" },
];

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tabs" role="tablist" aria-label="Movie categories">
      {TAB_ITEMS.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={activeTab === tab.key}
          className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
