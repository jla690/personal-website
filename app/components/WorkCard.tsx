interface Props {
  jobTitle: string;
  date: string;
  description: string[];
  company: string;
  languages: string[];
}

const WorkCard = ({
  jobTitle,
  date,
  description,
  company,
  languages,
}: Props) => {
  return (
    <div className="border-l-2 pl-6">
      <h3 className="text-base-content card-title text-xl font-medium mb-1">
        {jobTitle}
      </h3>
      <div className="text-base-content/60 mb-1">{company}</div>
      <div className="text-base-content/60 mb-3 text-sm">{date}</div>
      <div className="text-sm text-base-content/50 mb-2">
        {languages.join(", ")}
      </div>
      <ul className="list-disc space-y-2 pl-4 text-base-content/60">
        {description.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </div>
  );
};

export default WorkCard;
