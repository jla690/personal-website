import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-medium my-4 text-base-content">Projects</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-10">
        <ProjectCard
          link="https://github.com/jla690/experience-checker"
          title="Job Posting Experience Checker"
          description="Chrome extension to summarize YOE data in LinkedIn job postings"
          languages={["TypeScript"]}
        />
        <ProjectCard
          title="Unofficial AniList Clone"
          link="https://github.com/jla690/unofficial_anilist_program"
          description="Full-stack web app to retrieve and display real-time anime and manga data"
          languages={["TypeScript", "Python"]}
        />
        <ProjectCard
          title="Decaf Compiler (Not Public)"
          description="Fully functional compiler for the Decaf language (Java-like teaching language)"
          languages={["C++", "Yacc", "Lex"]}
        />
        <ProjectCard
          title="Integral Visualizer"
          description="Program to visualize different integration methods on different functions"
          link="https://github.com/jla690/integral-visualizer"
          languages={["Python"]}
        />
        <ProjectCard
          title="Home Defense System"
          description="Project using Beaglebone Black to monitor home using a variety of different sensors"
          link="https://github.com/jla690/Home_Defense_System"
          languages={["C++", "C"]}
        />
        <ProjectCard
          title="Item Manager"
          description="Website that can be used for cataloguing items like a store would. Uses SQLite database"
          link="https://github.com/jla690/flask-website-project"
          languages={["Python"]}
        />
      </div>
    </div>
  );
};

export default Projects;
