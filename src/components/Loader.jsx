/** Clean light-theme loader. Lifts away like a panel when `done`. */
export default function Loader({ done }) {
  return (
    <div className={`loader ${done ? "loader--done" : ""}`} aria-hidden="true">
      <div className="loader__name">
        RITESH<span className="loader__reg">®</span>
      </div>
      <div className="loader__meta">LOADING THE WORK</div>
      <div className="loader__bar">
        <div className="loader__bar-inner" />
      </div>
    </div>
  );
}