import RunCard from "../components/RunCard.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import RacePredictor from "../components/dashboards/RacePredictor.jsx";
import TrainingStatusPanel from "../components/dashboards/TrainingStatusPanel.jsx";
import WeeklyVolumeChart from "../components/dashboards/WeeklyVolumeChart.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getAllRuns } from "../data/runsRepository.js";
import { getPhoto } from "../data/photosRepository.js";

function Running() {
  useDocumentTitle("Running");
  const runs = getAllRuns();

  return (
    <>
      <section className="page-header container">
        <EditableText path="running.eyebrow" as="span" className="eyebrow" />
        <EditableText path="running.title" as="h1" multiline />
        <EditableText path="running.lede" as="p" className="page-header__lede" multiline />
      </section>

      <section className="container page-banner">
        <PhotoSlot photo={getPhoto("running")} variant="banner" />
      </section>

      <section className="section container">
        <div className="dashboard-grid">
          <RacePredictor />
          <TrainingStatusPanel />
        </div>
      </section>

      <section className="section container">
        <WeeklyVolumeChart />
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <EditableText path="running.logEyebrow" as="span" className="eyebrow" />
            <EditableText path="running.logTitle" as="h2" />
          </div>
        </div>
        <div className="card-grid">
          {runs.map((run) => (
            <RunCard run={run} key={run.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Running;
