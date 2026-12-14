import { FaGithub } from "react-icons/fa";

interface Props {
  title: string;
  link?: string;
  languages?: string[];
  description: string;
}

const ProjectCard = ({ title, link, description, languages = [] }: Props) => {
  return (
    <div className="card card-border bg-base-100 border-base-100 card-md hover:border-base-content transition-colors duration-100">
      <div className="card-body text-center items-end justify-between">
        <div className="w-full">
          <h3 className="card-title w-full text-left font-medium text-base-content">
            {title}
          </h3>
          <p className="text-base-content text-left text-sm">{description}</p>
        </div>
        <div className="flex items-end justify-between w-full">
          <div className="text-xs text-base-content/50 text-left">
            {languages.join(", ")}
          </div>
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
              className="btn btn-outline btn-primary rounded-sm duration-100"
            >
              <FaGithub size={14} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
