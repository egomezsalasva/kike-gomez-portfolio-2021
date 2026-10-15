import { gsap } from "gsap";
export const clipboardAnimation = (
  clipRef: HTMLDivElement | null,
  clipConfirmRef: HTMLDivElement | null,
) => {
  let tl = gsap.timeline({ paused: true });
  tl.to(
    clipRef,
    { duration: 0.5, yPercent: -100, ease: "power2.inOut" },
    "a",
  ).to(
    clipConfirmRef,
    { duration: 0.5, yPercent: -100, ease: "power2.inOut" },
    "a",
  );
  return tl;
};
