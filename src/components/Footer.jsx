export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        © {year} {name}. Built with React &amp; Vite.
      </p>
    </footer>
  );
}
