export default function PageWrapper({
  children,
  className = "",
}) {
  return (
    <main className={`page-wrapper ${className}`}>
      {children}
    </main>
  );
}