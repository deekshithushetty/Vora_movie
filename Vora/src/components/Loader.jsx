import "./Loader.css";

const Loader = ({ text = "Loading…" }) => {
  return (
    <div
      className="loader-container"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="spinner" aria-hidden="true"></div>
      <p className="loader-text">{text}</p>
    </div>
  );
};

export default Loader;
