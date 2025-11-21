import CardProduct from '../components/Fragments/CardProduct';

const products = [
    {
        id: "1",
        name: "Sepatu Baru",
        price: "Rp 1.000.000",
        image: "/images/shoes-1.jpg",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum provident aspernatur, aliquam dolorum voluptatibus nulla repudiandae ullam non, nam vel omnis ut eum sint vitae ratione quaerat voluptas? Vero, tempore?"
    },
    {
        id: "2",
        name: "Sepatu Lama",
        price: "Rp 1.000.000",
        image: "/images/shoes-1.jpg",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Harum provident aspernatur, aliquam dolorum voluptatibus nulla repudiandae ullam non, nam vel omnis ut eum sint vitae ratione quaerat voluptas? Vero, tempore?"
    },
];


const ProductPage = () => {
    return (
        <div className="flex justify-center">
            {products.map((product) => (
                <CardProduct>
                    <CardProduct.Header image={product.image}/>
                    <CardProduct.Body name={product.name}>{product.description}</CardProduct.Body>
                    <CardProduct.Footer price={product.price}/>
                </CardProduct>
            ))}
        </div>
    );
};

export default ProductPage;