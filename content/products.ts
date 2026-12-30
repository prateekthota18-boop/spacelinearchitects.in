/**
 * Spaceline Enterprises catalogue entries.
 * Only two verified categories: "False Ceiling" and "Other Materials".
 * Do not invent product names, brands, specifications, or prices.
 *
 * To add a real product photo:
 * 1. Drop the original image into source-images/products/<filename>.jpg
 * 2. Run `npm run images`
 * 3. Set `image` below, e.g.
 *    image: { src: "/images/products/ceiling-01", alt: "False ceiling material", widths: [640, 1024] }
 */

import type { SlotImageData } from "./projects";

export type ProductCategory = "False Ceiling" | "Other Materials";

export interface ProductEntry {
  id: string;
  category: ProductCategory;
  name: string;
  description: string;
  specifications: string;
  placeholderLabel: string;
  image?: SlotImageData;
}

export const productCategories: ProductCategory[] = [
  "False Ceiling",
  "Other Materials",
];

export const products: ProductEntry[] = [
  {
    id: "fc-01",
    category: "False Ceiling",
    name: "False ceiling product",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "False ceiling product image",
    image: {
      src: "/images/products/ceiling-01",
      alt: "Architectural false ceiling with recessed cove lighting, matte black track, and linear timber baffles",
      widths: [640, 1024, 1152],
      width: 1152,
      height: 864,
    },
  },
  {
    id: "fc-02",
    category: "False Ceiling",
    name: "False ceiling system",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "False ceiling product image",
  },
  {
    id: "fc-03",
    category: "False Ceiling",
    name: "Ceiling finish material",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "False ceiling product image",
  },
  {
    id: "om-01",
    category: "Other Materials",
    name: "Architectural material",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "Material image",
    image: {
      src: "/images/products/materials-01",
      alt: "Curated architectural samples including travertine, lime plaster, oak veneer, linen, and matte black profile",
      widths: [640, 1024, 1152],
      width: 1152,
      height: 864,
    },
  },
  {
    id: "om-02",
    category: "Other Materials",
    name: "Interior finish material",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "Material image",
  },
  {
    id: "om-03",
    category: "Other Materials",
    name: "Allied supply material",
    description: "Product overview available on request.",
    specifications: "Specifications available on request.",
    placeholderLabel: "Material image",
  },
];
