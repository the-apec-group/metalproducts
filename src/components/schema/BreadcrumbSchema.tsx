import React from "react";
import SchemaMarkup from "./SchemaMarkup";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
  id?: string;
}

const BASE_URL = "https://www.metalproductsusa.com";

export default function BreadcrumbSchema({ items, id }: BreadcrumbSchemaProps) {
  const breadcrumbGraph = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? BASE_URL : `${BASE_URL}${item.path}`,
    })),
  };

  return (
    <SchemaMarkup
      id={id || `breadcrumb-schema-${items[items.length - 1]?.path || "root"}`}
      data={breadcrumbGraph}
    />
  );
}

