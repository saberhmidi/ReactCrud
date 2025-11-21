function NewMessageNotification() {
    const hasNewMessage = true;
    return (
        <div>
            {hasNewMessage && <p>Vous avez un nouveau message !</p>}
        </div>
    );
}
export default  NewMessageNotification;