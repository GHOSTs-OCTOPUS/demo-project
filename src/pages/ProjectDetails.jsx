import { useParams, Navigate, } from "react-router-dom";

import projectsData from "../data/projectsData";

import ProjectHero from "../components/project/ProjectHero";

import ProjectOverview from "../components/project/ProjectOverview";

import ChallengeSolution from "../components/project/ChallengeSolution";

import ProjectGallery from "../components/project/ProjectGallery";

import TechStack from "../components/project/TechStack";

import ResultsSection from "../components/project/ResultsSection";

import RelatedProjects from "../components/project/RelatedProjects";

import SEO from "../components/seo/SEO";

import "../components/project/project-details.css";

export default function ProjectDetails() {

  const { slug } =
    useParams();

  const project =
    projectsData.find(
      item =>
        item.slug === slug
    );

  if (!project) {
    return (
      <Navigate to="/404" />
    );
  }

  return (
    <>

      <SEO
        title={`${project.title} | Case Study`}
        description={
          project.shortDescription
        }
        url={
          `/projects/${project.slug}`
        }
        image={
          project.thumbnail
        }
      />

      <ProjectHero
        project={project}
      />

      <ProjectOverview
        project={project}
      />

      <ChallengeSolution
        project={project}
      />

      <ProjectGallery
        project={project}
      />

      <TechStack
        project={project}
      />

      <ResultsSection
        project={project}
      />

      <RelatedProjects
        currentProject={
          project.id
        }
      />

    </>
  );
}