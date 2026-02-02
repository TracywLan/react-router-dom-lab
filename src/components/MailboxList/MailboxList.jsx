import { Link } from 'react-router-dom';

const MailboxList = (props) => {
  return (
    <>
      <h1>Mailbox List</h1>
      <div className="mailbox-list"> 
        
        {props.mailboxes.map((currentBox) => (
          
          <Link key={currentBox._id} to={`/mailboxes/${currentBox._id}`}>
            <div className="mail-box">
              {currentBox._id}
            </div>
          </Link>
          
        ))}
        
      </div>
    </>
  );
};

export default MailboxList;