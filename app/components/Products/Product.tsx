import Image from "next/image";
import "./Products.css";

export default function Product(props: {
	name: string;
	price: string;
	image: string;
}) {
	const { name, price, image } = props;

	return (
		<div className="product">
			<div className="product-img-wrapper">
				<Image
					src={image}
					alt={`product ${name}`}
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					className="product-image"
				></Image>
			</div>

			<div className="product-bottom">
				<div className="product-name">{name}</div>
				<div className="product-price">{price}</div>
			</div>
		</div>
	);
}
