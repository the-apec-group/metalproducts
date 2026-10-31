import React from "react";

interface SchemaMarkupProps {
  id?: string;
  data: Record<string, unknown> | Record<string, unknown>[];
}

const SchemaMarkup: React.FC<SchemaMarkupProps> = ({ id, data }) => {
  return (
    <script
      id={id}
      type="application/ld+json"
      // Escape '<' to prevent script-breakout XSS in JSON-LD blocks
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default SchemaMarkup;
