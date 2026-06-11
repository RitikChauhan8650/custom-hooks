import logo from "./logo.svg";
import "./App.css";
import useCount from "./useCount";
import { useDebounce } from "./useDebounce";
import { useEffect, useRef, useState } from "react";
import { useThrottle } from "./useThrottle";
import { useClickOutSide } from "./useClickOutside";
import { useMediaQuery } from "./useMediaQuery";
import { usePrevious } from "./usePrevious";
import { useInfiniteScroll } from "./useIntersectionObserver";
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100vh",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "300px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
};

function App() {
  const [count, increment] = useCount(0);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();
  const [currentWidth, setCurrentWidth] = useState();
  const [newProducts, setNewProducts] = useState([]);
  const [limit] = useState(10);
  const [skip, setSkip] = useState(0);

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const handleThrottle = useThrottle(() => {
    console.log("click done...........");
  }, 5000);

  const fetchProducts = async (value) => {
    if (!value.trim()) {
      setProducts([]);
      return;
    }

    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${value}`,
      );

      const data = await response.json();

      setProducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  const debouncedSearch = useDebounce(fetchProducts, 1000);

  const handleChange = (e) => {
    const value = e.target.value;

    setSearch(value);

    debouncedSearch(value);
  };

  useClickOutSide(dropdownRef, () => {
    setIsOpen(false);
  });

  const isMobile = useMediaQuery("(max-width:768px)");
  const [newCount, setNewCount] = useState(0);

  const prevCount = usePrevious(count);

  const fetchData = async () => {
    if (loading || !hasMore) return;

    try {
      setLoading(true);

      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
      );

      const data = await response.json();

      setNewProducts((prev) => [...prev, ...data.products]);

      setSkip((prev) => prev + limit);

      if (data.products.length < limit) {
        setHasMore(false);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  console.log("newproducts---------", newProducts);

  const loaderRef = useInfiniteScroll(fetchData, hasMore && !loading);

  return (
    <>
      <div>
        <div className="App">
          {count}
          <button onClick={increment}>Add</button>
        </div>
        <div>
          <div style={{ padding: "20px" }}>
            <input
              type="text"
              value={search}
              onChange={handleChange}
              placeholder="Search products..."
            />

            {products.map((product) => (
              <div key={product.id}>
                <h3>{product.title}</h3>
              </div>
            ))}
          </div>
        </div>
        <div>
          <button onClick={handleThrottle}>Throttle</button>
        </div>

        <div onClick={() => setIsOpen(true)}>Open the modal</div>
        {isOpen && (
          <div style={overlayStyle}>
            <div ref={dropdownRef} style={modalStyle}>
              <h2>Modal Title</h2>
              <p>Modal Content</p>
            </div>
          </div>
        )}

        <div>{isMobile ? "Mobile view................" : "Desktop view"}</div>
      </div>

      <div style={{ marginTop: "50px" }}>
        <h2>Current: {newCount}</h2>
        <h2>Previous: {prevCount}</h2>

        <button onClick={() => setNewCount(count + 1)}>Increment</button>
      </div>

      {/* Intersectionobserver part */}
      <div>
        <div>
          {newProducts.map((product) => (
            <div key={product.id}>
              <h3>{product.title}</h3>
            </div>
          ))}

          {loading && <p>Loading...</p>}

          {hasMore && (
            <div
              ref={loaderRef}
              style={{
                height: "40px",
                background: "lightgray",
              }}
            >
              Observer Target
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
