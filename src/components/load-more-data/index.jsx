import { useEffect, useState } from "react";
import "./styles.css";
const Index = () => {
  const [loading, setLoading] = useState(false);
  const [disableButton, setDisableButton] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products?limit=28&skip=${
          count === 0 ? 0 : count * 28
        }`
      );
      const result = await response.json();
      if (result && result.products && result.products.length) {
        setProducts((prevData) => [...prevData, ...result.products]);
        setLoading(false);
      }
      console.log(result);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  let ignore = false;
  useEffect(() => {
    console.log({ ignore });
    if (!ignore) {
      fetchProducts();
    }
    return () => {
      ignore = true;
      console.log({ ignore });
      console.log({ products });
    };
  }, [count]);
  console.log({ products });

  useEffect(() => {
    if (products && products.length === 194) setDisableButton(true);
  }, [products]);

  return (
    <div className="load-container">
      {loading && (
        <>
          <h2>Loading data ! Please wait</h2>
        </>
      )}
      <div className="product-container">
        {products && products.length
          ? products.map((item) => (
              <div className="product" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))
          : null}
      </div>
      <div className="btn">
        <button disabled={disableButton} onClick={() => setCount(count + 1)}>
          Load More Products
        </button>
        <h2>
          {disableButton ? <p>You have reached to 194 products</p> : null}
        </h2>
      </div>
    </div>
  );
};

export default Index;
