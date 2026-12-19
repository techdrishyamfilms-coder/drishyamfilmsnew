import pinkLogo from "../assets/logo/pink.png";

export default function LoadingOverlay({ visible }) {
  return (
    <div className={`app-loading-overlay${visible ? "" : " is-hidden"}`} aria-hidden={!visible}>
      <img src={pinkLogo} alt="" className="app-loading-logo" />
    </div>
  );
}
