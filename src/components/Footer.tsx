import { COLLEGE_NAME } from "@/lib/items";

export function Footer() {
  return (
    <footer className="cf-footer">
      <div className="cf-container cf-footer-inner">
        <p>
          <strong>CampusFind</strong> — Lost and Found Portal
        </p>
        <p>{COLLEGE_NAME}</p>
        <a href="http://www.jnnce.ac.in/jnndemo/" target="_blank" rel="noreferrer">
          Visit the college website
        </a>
      </div>
    </footer>
  );
}
