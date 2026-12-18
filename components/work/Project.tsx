import { FunctionComponent } from "react";
import Link from "next/link";

type Props = {
  linkUrl?: string;
  pagePath: string;
  title: string;
  role: "Development & Design" | "Development" | "Design";
};

const Project: FunctionComponent<Props> = ({
  linkUrl,
  pagePath,
  title,
  role,
}) => {
  return (
    <div className="workProject">
      <Link href={pagePath}>
        <div className="workProjectTitle">{title}</div>
      </Link>
      <div className="workProjectText">
        {role}{" "}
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
