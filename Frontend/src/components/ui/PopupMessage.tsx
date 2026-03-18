import "./PopupMessage.css";

type PopupMessageProps = {
  message: string;
};

function PopupMessage({ message }: PopupMessageProps) {
  return (
    <div className="popup-message" role="alert">
      <p>{message}</p>
    </div>
  );
}

export default PopupMessage;
