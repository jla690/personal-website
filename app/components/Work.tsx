import WorkCard from "./WorkCard";
import { jobs } from "../data/work";

const Work = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-medium mb-12 text-base-content">
        Work History
      </h2>
      <div className="space-y-12">
        {jobs.map((job) => (
          <WorkCard
            key={`${job.company}-${job.jobTitle}-${job.date}`}
            {...job}
          />
        ))}
      </div>
    </div>
  );
};

export default Work;
