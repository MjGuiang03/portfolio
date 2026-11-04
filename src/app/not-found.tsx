import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-24 px-4">
      <p className="label-mono text-xs text-text-secondary mb-3">404 — PAGE NOT FOUND</p>
      <h1 className="font-heading text-6xl sm:text-8xl text-text-primary mb-4">
        LOST YOUR WAY?
      </h1>
      <p className="body-p max-w-md mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/#hero" className="btn-outline px-6 py-3.5 gap-2">
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO HOME</span>
      </Link>
    </div>
  );
}

