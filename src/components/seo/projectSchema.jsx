import { Helmet } from "react-helmet-async";

export default function ProjectSchema({
  project,
}) {

  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "CreativeWork",

    name:
      project.title,

    description:
      project.description,

    image:
      project.image
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}