import { ReactNode } from "react";

export default function Products(props: { children: ReactNode }) {
	const { children } = props;

	return <div className="products">{children}</div>;
}
