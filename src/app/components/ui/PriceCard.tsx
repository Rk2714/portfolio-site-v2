import type { ReactNode } from "react";

type Props = {
  title: string;
  price: string;
  terms: string;
  children: ReactNode;
  featured?: boolean;
  id?: string;
};

export default function PriceCard({ title, price, terms, children, featured, id }: Props) {
  return (
    <article id={id} className={featured ? "refresh-card refresh-price refresh-featured" : "refresh-card refresh-price"}>
      <h3>{title}</h3>
      <p className="refresh-price__amount">{price}</p>
      <p className="refresh-price__terms">{terms}</p>
      {children}
    </article>
  );
}
