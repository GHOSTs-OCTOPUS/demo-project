import { useState } from "react";

import projectsData from "../data/projectData";

import ProjectsHero from "../components/projects/ProjectsHero";
import ProjectsFilter from "../components/projects/ProjectsFilter";
import ProjectCard from "../components/projects/ProjectCard";
import Pagination from "../components/projects/Pagination";

import "../components/projects/projects.css";

const PER_PAGE = 6;

export default function Projects() {
  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [page, setPage] =
    useState(1);

  const filteredProjects =
    projectsData.filter((project) => {

      const searchMatch =
        project.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const categoryMatch =
        category === "All"
          ? true
          : project.category ===
            category;

      return (
        searchMatch &&
        categoryMatch
      );
    });

  const totalPages =
    Math.ceil(
      filteredProjects.length /
        PER_PAGE
    );

  const currentProjects =
    filteredProjects.slice(
      (page - 1) * PER_PAGE,
      page * PER_PAGE
    );

  return (
    <>
      <ProjectsHero />

      <section className="section">

        <div className="container">

          <input
            type="text"
            placeholder="Search projects..."
            className="search-input"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <ProjectsFilter
            selected={category}
            onChange={setCategory}
          />

          <div className="projects-grid">

            {currentProjects.map(
              (project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                />
              )
            )}

          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            setCurrentPage={setPage}
          />

        </div>

      </section>
    </>
  );
}