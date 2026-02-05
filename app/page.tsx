import Link from "next/link";
import Products from "./components/Products/Products";
import Product from "./components/Products/Product";

export default function Home() {
	return (
		<div>
			<div className="container">
				<header className="header">
					<div className="header-left">
						<div>Header content 1</div>
						<div>Header content 3</div>
						<div>Header content 4</div>
						<div>Header content 5</div>
						<div>Header content 6</div>
					</div>
					<div className="header-right">
						<Link href="/login">Login</Link>
					</div>
				</header>

				<Products>
					<Product
						name="Iphone 13"
						price="399$"
						image="https://ifonkigsm.pl/wp-content/uploads/2025/09/13-5.png"
					></Product>
					<Product
						name="Iphone 14"
						price="599$"
						image="https://ifonkigsm.pl/wp-content/uploads/2025/09/13-4.png"
					></Product>
					<Product
						name="Iphone 12"
						price="299$"
						image="https://ifonkigsm.pl/wp-content/uploads/2025/07/11pro-2-1.png"
					></Product>
					<Product
						name="Iphone XS"
						price="199$"
						image="https://ifonkigsm.pl/wp-content/uploads/2025/07/12-3.png"
					></Product>
				</Products>
			</div>
		</div>
	);
}
