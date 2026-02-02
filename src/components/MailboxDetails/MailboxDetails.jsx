import { useParams } from 'react-router-dom';

const MailboxDetails = (props) => {

  const { mailboxId } = useParams();

  const selectedBox = props.mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );


  if (!selectedBox) {
    return <h1>Mailbox Not Found!</h1>;
  }

  return (
    <main>
      <h1>Mailbox {selectedBox._id}</h1>
      <dl>
        <dt>Box Owner:</dt>
        <dd>{selectedBox.boxOwner}</dd>
        
        <dt>Box Size:</dt>
        <dd>{selectedBox.boxSize}</dd>
      </dl>
    </main>
  );
};

export default MailboxDetails;