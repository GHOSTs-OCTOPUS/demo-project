import { Helmet } from "react-helmet-async";

export default function PersonSchema() {
  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "Person",

    name:
      "Vikas Kole",

    url:
      "https://vikaskole.com",

    image:
      "https://vikaskole.com/profile.jpg",

    jobTitle:
      "Freelance Web Developer",

    sameAs: [
      "https://linkedin.com/in/vikas-kole",
      "https://github.com/VikasKole"
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}