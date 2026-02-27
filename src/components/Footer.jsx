export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>© {year} FlowPilot SaaS — All rights reserved</p>
    </footer>
  );
}