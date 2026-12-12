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
      {featured ? (
        <span className="refresh-price__mark" aria-hidden="true">
          <svg viewBox="0 0 28 28" width="28" height="28">
            <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="19" r="3" />
              <circle cx="19" cy="9" r="3" />
              <path d="M12 19h4a4 4 0 0 0 0-8h-2" />
            </g>
          </svg>
        </span>
      ) : null}
      <h3>{title}</h3>
      <p className="refresh-price__amount">{price}</p>
      <p className="refresh-price__terms">{terms}</p>
      {children}
    </article>
  );
}
