import { FunctionComponent } from "react";

type Props = {
  clickHandler: () => void;
  clipRef: (element: HTMLDivElement | null) => void;
  clipConfirmRef: (element: HTMLDivElement | null) => void;
};

const ContactContent: FunctionComponent<Props> = ({
  clickHandler,
  clipRef,
  clipConfirmRef,
}) => {
  return (
    <>
      <div className="title">
        <h2>Contact</h2>
      </div>

      <div className="emailContainer">
        <div className="wrapper" onClick={clickHandler}>
          <div className="clipWrapper">
            <div className="clip" ref={clipRef}>
              Copy To Clipboard
            </div>
            <div className="clipConfirmed" ref={clipConfirmRef}>
              Copied To Clipboard!
            </div>
          </div>
          <div className="email">
            dev<span>@</span>kikegomez.com
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactContent;
