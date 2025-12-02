import { useEffect } from "react";

interface SeoProps {
  title?: string;
  description?: string;
}

export function Seo({ 
  title = "Instinct Marketing | AI-Powered Growth Systems", 
  description = "The fusion of Human Strategy and AI Precision. We build the future of lead generation and business development."
}: SeoProps) {
  
  useEffect(() => {
    // Update title
    const fullTitle = title.includes("|") ? title : `${title} | Instinct Marketing`;
    document.title = fullTitle;

    // Update meta tags
    const metaTags = {
      'description': description,
      'og:title': fullTitle,
      'og:description': description,
      'twitter:title': fullTitle,
      'twitter:description': description
    };

    Object.entries(metaTags).forEach(([name, content]) => {
      // Handle standard meta tags
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        // Handle OG tags which use 'property' instead of 'name'
        element = document.querySelector(`meta[property="${name}"]`);
      }

      if (element) {
        element.setAttribute('content', content);
      }
    });
  }, [title, description]);

  return null;
}