import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CatalogEmpty, CatalogError } from "./catalog-feedback";
import { ProductCard } from "./product-card";
import { ProductGrid } from "./product-grid";
import type { Product } from "@/domain/product/types";

vi.mock("next/image", () => ({
  default: (props: React.ComponentProps<"img"> & { fill?: boolean; priority?: boolean }) => {
    const { fill, priority, ...imageProps } = props;
    void fill;
    void priority;
    return <img {...imageProps} alt={imageProps.alt ?? ""} />;
  },
}));
vi.mock("next/link", () => ({
  default: ({ children, ...props }: React.ComponentProps<"a">) => <a {...props}>{children}</a>,
}));

const product = {
  id: "rosa-1",
  name: "Rosa",
  binomialName: "Rosa gallica",
  price: 12.5,
  imageUrl: "https://example.com/rosa.jpg",
  wateringsPerWeek: 2,
  fertilizerType: "nitrogen",
  heightInCm: 30,
} satisfies Product;

describe("catalog components", () => {
  it("renders product information and an accessible detail link", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole("heading", { name: "Rosa" })).toBeVisible();
    expect(screen.getByText("Rosa gallica")).toBeVisible();
    expect(screen.getByText("€12.50")).toBeVisible();
    expect(screen.getByRole("img", { name: "Rosa" })).toHaveAttribute("src", product.imageUrl);
    expect(screen.getByRole("link", { name: "Ver detalles de Rosa" })).toHaveAttribute(
      "href",
      "/products/rosa-1",
    );
  });

  it("renders every product in the catalog region", () => {
    render(<ProductGrid products={[product, { ...product, id: "tulipan", name: "Tulipán" }]} />);

    expect(screen.getByRole("region", { name: "Catálogo de flores" })).toBeVisible();
    expect(
      screen.getByRole("region", { name: "Catálogo de flores" }).querySelectorAll("article"),
    ).toHaveLength(2);
  });

  it("communicates error and empty results accessibly", () => {
    const { rerender } = render(<CatalogError />);
    expect(screen.getByRole("alert")).toHaveTextContent("No pudimos cargar el catálogo");

    rerender(<CatalogEmpty query="orquídea" />);
    expect(screen.getByRole("status")).toHaveTextContent("orquídea");
  });
});
