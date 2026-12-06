import React from "react";
import WorkCard from "./WorkCard";

const Work = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-medium mb-12 text-base-content">
        Work History
      </h1>
      <div className="space-y-12">
        <WorkCard
          jobTitle="Software Developer II"
          date="November 2026 - Present"
          description={["• Working on ODBC wrapper"]}
          company="Improving"
          languages={["C++", "Github Actions"]}
        ></WorkCard>
        <WorkCard
          jobTitle="Software Engineer"
          date="February 2026 - October 2026"
          description={[
            "• Developed and maintained Google BigQuery JDBC/ODBC drivers in Java and C++",
            "• Raised unit test coverage from 70% to 90% in critical code paths by integrating JaCoCo into the Jenkins build pipeline",
            "• Partnered with Google engineers in weekly syncs to align on driver roadmap, fixes, and release priorities",
            "• Triaged, reproduced, and resolved 5+ customer-reported issues",
            "• Built and tested release candidates for the JDBC driver via Jenkins, supporting 4+ driver releases",
            "• Implemented post-quantum cryptography (PQC) support in the JDBC driver to prepare for Google's security targets",
            "• Built a custom access token authentication workflow for the ODBC driver, enabling users to pass in access tokens directly",
            "• Diagnosed picosecond timestamp precision failures in the JDBC driver and documented multiple solutions for Google, then transitioned the work to a teammate",
          ]}
          company="insightsoftware"
          languages={["Java", "C++", "BigQuery", "Jenkins", "JDBC", "ODBC"]}
        ></WorkCard>
        <WorkCard
          jobTitle="Software Developer 1"
          date="January 2024 - August 2024"
          description={[
            "• Worked on Java JDBC Wrapper and NodeJS Wrapper projects in an agile development style",
            "• Wrote custom regex to support endpoints from Chinese AWS regions on JDBC Wrapper",
            "• Ported over 5+ plugins from JDBC Wrapper to NodeJS Wrapper, reducing feature gaps between the two",
            "• Added AD FS and Okta support into NodeJS Wrapper, providing additional authentication methods for users",
            "• Configured Github Actions integration tests to run on both LTS and latest database versions, doubling testing pipeline throughput",
            "• Benchmarked the NodeJS wrapper, discovering an import bottleneck that made it 100× slower than the Java wrapper implementation",
          ]}
          company="Improving"
          languages={["Java", "TypeScript", "Amazon RDS", "Amazon Aurora"]}
        ></WorkCard>
        <WorkCard
          jobTitle="Junior Software Developer"
          date="January 2022 - August 2022"
          description={[
            "• Developed unit tests that improved reliability of key features and reduced regressions during development",
            "• Worked on Primary Key/Foreign Key support for JDBC database driver, allowing for more complete SQL support",
            "• Collaborated with clients to discuss potential solutions for new features and bug fixes, reducing ambiguity",
            "• Implemented feature for custom stale HTTP connection timeouts, allowing for successful long-running SQL queries",
          ]}
          company="Magnitude Software"
          languages={["C++", "Java", "SQL", "ODBC", "JDBC"]}
        ></WorkCard>
      </div>
    </div>
  );
};

export default Work;
