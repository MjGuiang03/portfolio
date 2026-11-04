import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="py-12 bg-background border-t border-border-divider px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <p className="desc-text">
          &copy; {currentYear} Marc Joefreal A. Guiang. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-text-primary">
          <a
            href="https://github.com/MjGuiang03"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-75 transition-opacity p-1"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/marc-joefreal-guiang"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-75 transition-opacity p-1"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:marcjoefreal@gmail.com"
            className="hover:opacity-75 transition-opacity p-1"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
