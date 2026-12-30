import { FunctionComponent, ReactNode } from "react";

type FigureProps = {
  src: string;
  alt: string;
  caption: ReactNode;
  size?: "sixty";
};

const ProjectFigure: FunctionComponent<FigureProps> = ({
  src,
  alt,
  caption,
  size,
}) => (
  <figure
    className={
      size === "sixty"
        ? "projectImageFigure projectImageFigureSixty"
        : "projectImageFigure"
    }
  >
    <img className="projectImage projectImageNarrow" src={src} alt={alt} />
    <figcaption>{caption}</figcaption>
  </figure>
);

const groupClassName = {
  pair: "projectImagePair",
  triple: "projectImageTriple",
  square: "projectImageSquare",
} as const;

type GroupProps = {
  layout: keyof typeof groupClassName;
  children: ReactNode;
};

export const ProjectImageGroup: FunctionComponent<GroupProps> = ({
  layout,
  children,
}) => <div className={groupClassName[layout]}>{children}</div>;

export default ProjectFigure;
