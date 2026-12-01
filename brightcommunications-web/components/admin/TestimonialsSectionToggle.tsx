"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { toggleTestimonialsSection } from "@/lib/actions/testimonials";

export function TestimonialsSectionToggle({ initialVisible }: { initialVisible: boolean }) {
  const router = useRouter();
  const [visible, setVisible] = useState(initialVisible);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    const nextVisible = !visible;
    setError(null);
    setVisible(nextVisible);

    startTransition(async () => {
      const result = await toggleTestimonialsSection(nextVisible);
      if (!result.success) {
        setVisible(!nextVisible);
        setError(result.error ?? "Failed to update visibility.");
        return;
      }
      setVisible(result.showTestimonials);
      router.refresh();
    });
  };

  return (
    <div className="admin-toggle-wrap">
      <div className="admin-toggle-card">
        <span className="admin-toggle-card__label" id="testimonials-visibility-label">
          Website Testimonials Section
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={visible}
          aria-labelledby="testimonials-visibility-label"
          className="admin-toggle-switch"
          onClick={handleToggle}
          disabled={isPending}
          title={visible ? "Click to hide testimonials section on the website" : "Click to show testimonials section on the website"}
        >
          <span className="admin-toggle-switch__thumb" />
        </button>
        <span className={`admin-badge ${visible ? "admin-badge--published" : "admin-badge--draft"}`}>
          {isPending ? "Saving..." : visible ? "Visible" : "Hidden"}
        </span>
      </div>
      {error ? <p className="admin-error">{error}</p> : null}
    </div>
  );
}
