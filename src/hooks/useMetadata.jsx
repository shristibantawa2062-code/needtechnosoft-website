import { useEffect } from "react";

/**
 * Hook to dynamically update SEO and Social Meta tags via Javascript.
 * Targeted elements must have the corresponding IDs in index.html.
 * 
 * @param {Object} metadata The metadata object to apply.
 * @param {string} [metadata.title] Document title.
 * @param {string} [metadata.description] Page description.
 * @param {string} [metadata.keywords] Page keywords comma-separated.
 * @param {string} [metadata.ogTitle] OpenGraph title.
 * @param {string} [metadata.ogDescription] OpenGraph description.
 * @param {string} [metadata.ogImage] OpenGraph image URL.
 * @param {string} [metadata.ogUrl] OpenGraph canonical URL.
 * @param {Object} [metadata.jsonLd] Optional script object to merge/override structured data.
 */
export function useMetadata(metadata) {
  useEffect(() => {
    if (!metadata) return;

    // 1. Update Page Title
    if (metadata.title) {
      document.title = metadata.title;
      const elTitle = document.getElementById("meta-title");
      if (elTitle) elTitle.innerText = metadata.title;
    }

    // Helper function to update elements by ID
    const updateMeta = (id, value, attribute = "content") => {
      if (value !== undefined && value !== null) {
        const el = document.getElementById(id);
        if (el) {
          el.setAttribute(attribute, value);
        }
      }
    };

    // 2. Primary Meta Tags
    updateMeta("meta-description", metadata.description);
    updateMeta("meta-keywords", metadata.keywords);

    // 3. Open Graph Tags
    updateMeta("meta-og-title", metadata.ogTitle || metadata.title);
    updateMeta("meta-og-description", metadata.ogDescription || metadata.description);
    updateMeta("meta-og-image", metadata.ogImage);
    updateMeta("meta-og-url", metadata.ogUrl);

    // 4. Twitter Tags
    updateMeta("meta-twitter-title", metadata.ogTitle || metadata.title);
    updateMeta("meta-twitter-description", metadata.ogDescription || metadata.description);
    updateMeta("meta-twitter-image", metadata.ogImage);

    // 5. JSON-LD Structured Data
    if (metadata.jsonLd) {
      const elJsonLd = document.getElementById("meta-jsonld");
      if (elJsonLd) {
        try {
          const currentSchema = JSON.parse(elJsonLd.textContent || "{}");
          const updatedSchema = { ...currentSchema, ...metadata.jsonLd };
          elJsonLd.textContent = JSON.stringify(updatedSchema, null, 2);
        } catch (e) {
          console.error("Error updating JSON-LD schema:", e);
        }
      }
    }
  }, [metadata]);
}
