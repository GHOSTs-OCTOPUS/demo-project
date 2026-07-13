import { Helmet } from "react-helmet-async";

export default function WebsiteSchema() {
  const schema = {
    "@context":
      "https://schema.org",

    "@type":
      "WebSite",

    name:
      "Vikas Kole Portfolio",

    url:
      "https://vikaskole.com",

    description:
      "Portfolio of Vikas Kole."
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}