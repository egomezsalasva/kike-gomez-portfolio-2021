import ContactContent from "./ContactContent";
import { clipboardAnimation } from "./@animations";
import { DesktopStyle, MobileStyle } from "./@styles";

const Contact = () => {
  let clipRef: HTMLDivElement | null = null;
  let clipConfirmRef: HTMLDivElement | null = null;
  let clipMobileRef: HTMLDivElement | null = null;
  let clipConfirmMobileRef: HTMLDivElement | null = null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText("egomezsalasva@gmail.com");
  };

  return (
    <>
      <DesktopStyle>
        <ContactContent
          clickHandler={() => {
            clipboardAnimation(clipRef, clipConfirmRef).play();
            copyToClipboard();
          }}
          clipRef={(el: HTMLDivElement | null) => {
            clipRef = el;
          }}
          clipConfirmRef={(el: HTMLDivElement | null) => {
            clipConfirmRef = el;
          }}
        />
      </DesktopStyle>

      <MobileStyle>
        <ContactContent
          clickHandler={() => {
            clipboardAnimation(clipMobileRef, clipConfirmMobileRef).play();
            copyToClipboard();
          }}
          clipRef={(el: HTMLDivElement | null) => {
            clipMobileRef = el;
          }}
          clipConfirmRef={(el: HTMLDivElement | null) => {
            clipConfirmMobileRef = el;
          }}
        />
      </MobileStyle>
    </>
  );
};
//

export default Contact;
