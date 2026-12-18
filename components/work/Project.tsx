import { FunctionComponent } from "react";
import Link from "next/link";

export type ProjectTag =
  "Audio" | "Arts & Fashion" | "Business Ops" | "Finance & Compliance";

type Props = {
  linkUrl?: string;
  pagePath: string;
  title: string;
  role: "Development & Design" | "Development" | "Design";
  tags?: ProjectTag[];
};

const Project: FunctionComponent<Props> = ({
  linkUrl,
  pagePath,
  title,
  role,
  tags,
}) => {
  return (
    <div className="workProject">
      <Link href={pagePath}>
        <div className="workProjectTitle">{title}</div>
      </Link>
      <div className="workProjectText">
        {role}{" "}
        {tags?.length ? (
          <div className="workProjectTags">{tags.join(" · ")}</div>
        ) : null}
        {linkUrl ? (
          <a
            className="viewSiteBtn"
            href={linkUrl}
            target="_blank"
            rel="noreferrer"
          >
            View Site
          </a>
        ) : null}
      </div>
    </div>
  );
};

export default Project;
