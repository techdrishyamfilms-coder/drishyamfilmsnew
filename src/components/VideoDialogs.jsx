export default function VideoDialogs({
  modal,
  setModal,
}) {
  return (
    <>
      {modal && (
        <div className="modal" onClick={() => setModal(null)}>
          <div
            className="modal-content film-video-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${modal.title} video`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close video"
              onClick={() => setModal(null)}
            >
              &times;
            </button>
            <video
              src={modal.video}
              poster={modal.image}
              autoPlay
              controls
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}
