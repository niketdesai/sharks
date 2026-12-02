import { useEffect, useState } from "react";
import Shell from "./layout/Shell.jsx";
import Roster from "./views/Roster.jsx";
import Depth from "./views/Depth.jsx";
import Cap from "./views/Cap.jsx";
import Prospects from "./views/Prospects.jsx";
import Picks from "./views/Picks.jsx";
import Comps from "./views/Comps.jsx";
import Notes from "./views/Notes.jsx";
import { ScenarioProvider } from "./model/store.jsx";

const TABS = [
  { id: "roster", label: "Roster", component: Roster, fill: true },
  { id: "depth", label: "Depth", component: Depth },
  { id: "cap", label: "Cap", component: Cap },
  { id: "prospects", label: "Prospects", component: Prospects },
  { id: "picks", label: "Picks", component: Picks },
  { id: "comps", label: "Comps", component: Comps },
  { id: "notes", label: "Notes", component: Notes },
];

const initial = () => {
  const h = window.location.hash.replace("#", "");
  return TABS.some((t) => t.id === h) ? h : "roster";
};

export default function App() {
  const [tab, setTab] = useState(initial);
  useEffect(() => { const on = () => setTab(initial()); window.addEventListener("hashchange", on); return () => window.removeEventListener("hashchange", on); }, []);
  const active = TABS.find((t) => t.id === tab);
  const View = active.component;
  const go = (id) => { setTab(id); history.replaceState(null, "", `#${id}`); };
  return (
    <ScenarioProvider>
      <Shell tabs={TABS} activeTab={tab} onTabChange={go} fill={active.fill}>
        <View />
      </Shell>
    </ScenarioProvider>
  );
}
