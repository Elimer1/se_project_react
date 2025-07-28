import "./ConfirmationModal.css";

function ConfirmationModal({ onClose, onConfirm }) {
  return (
    <div className="modal modal_opened">
      <div className="modal__content modal__content_confirm">
        <button onClick={onClose} type="button" className="modal__close" />
        <p className="modal__confirm-text">
          Are you sure you want to delete this item?
          <br />
          This action is irreversible.
        </p>
        <button
          onClick={onConfirm}
          type="button"
          className="modal__confirm-button"
        >
          Yes, delete item
        </button>
        <button
          onClick={onClose}
          type="button"
          className="modal__cancel-button"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmationModal;
