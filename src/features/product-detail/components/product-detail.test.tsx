import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductDetail, ProductDetailMessage } from "./product-detail";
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
  wateringsPerWeek: 1,
  fertilizerType: "nitrogen",
  heightInCm: 30,
} satisfies Product;

describe("ProductDetail", () => {
  it("shows product information and accessible navigation", () => {
    render(<ProductDetail product={product} />);

    expect(screen.getByRole("heading", { name: "Rosa" })).toBeVisible();
    expect(screen.getByText("Rosa gallica")).toBeVisible();
    expect(screen.getByText("€12.50")).toBeVisible();
    expect(screen.getByText(/Regar 1 vez por semana/)).toBeVisible();
    expect(screen.getByText(/Fertilizar con nitrógeno/)).toBeVisible();
    expect(screen.getByRole("navigation", { name: "Migas de pan" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
  });

  it("communicates an unavailable product and provides a way back", () => {
    render(<ProductDetailMessage role="alert">No encontramos este producto.</ProductDetailMessage>);

    expect(screen.getByRole("alert")).toHaveTextContent("No encontramos este producto");
    expect(screen.getByRole("link", { name: "Volver al catálogo" })).toHaveAttribute("href", "/");
  });
});
