import Image from "next/image";
import cap from "../../public/products/cap.webp";
import crewneck from "../../public/products/crewneck.webp";
import blank from "../../public/products/crewneck-blank.webp";
import hoodie from "../../public/products/hoodie.webp";
import shorts from "../../public/products/shorts.webp";
import tee from "../../public/products/tee.webp";
import tote from "../../public/products/tote.webp";
import tumbler from "../../public/products/tumbler.webp";

const PRODUCTS = { blank, cap, crewneck, hoodie, shorts, tee, tote, tumbler };

export type ProductName = keyof typeof PRODUCTS;

/** A Huddle product photo. Decorative unless `alt` is given. */
export function Product({
  name,
  alt = "",
  className,
  sizes = "400px",
  eager = false,
}: {
  name: ProductName;
  alt?: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={PRODUCTS[name]}
      alt={alt}
      className={className}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
