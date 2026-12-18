import { useMemo, useState } from "react";
import { Items, MenuItems } from "./data";
import { AppContext } from "./context";
import Header from "./components/Header";
import BannerName from "./components/BannerName";
import DebitCard from "./components/DebitCard";
import CartItem from "./components/CartItem";
import MenuCard from "./components/MenuCard";
import SubMenuContainer from "./components/SubMenuContainer";
import ItemCard from "./components/ItemCard";
import deliveryCourierImg from "./assets/images/delivery_courier_1797594847018.jpg";
import "./index.css";

const userName = "Aidana";

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [orderMessage, setOrderMessage] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (newItem) => {
    setOrderMessage("");
    setCart((prev) => {
      const existing = prev.find((el) => el.id === newItem.id);
      if (existing) {
        return prev.map((el) =>
          el.id === newItem.id ? { ...el, quantity: el.quantity + 1 } : el
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
  };

  const removeFromCart = (oldItem) => {
    setOrderMessage("");
    setCart((prev) =>
      prev
        .map((el) =>
          el.id === oldItem.id ? { ...el, quantity: el.quantity - 1 } : el
        )
        .filter((el) => el.quantity > 0)
    );
  };

  // Totals and counts are derived from the cart, so they cannot drift.
  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  // Search works across all categories.
  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return Items.filter((item) => {
      const matchesCategory =
        activeCategory === null || item.itemId === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const checkout = () => {
    if (cart.length === 0) return;
    setOrderMessage(
      `Order placed! ${cartItemCount} item${
        cartItemCount === 1 ? "" : "s"
      } for $${cartTotal.toFixed(2)}. Your cart has been cleared.`
    );
    setCart([]);
  };

  const filterByCategory = (menuItem) => {
    setOrderMessage("");
    setActiveCategory((current) =>
      current === menuItem.itemId ? null : menuItem.itemId
    );
  };

  const showAllItems = () => {
    setOrderMessage("");
    setActiveCategory(null);
    setSearch("");
  };

  const state = {
    cart,
    cartItemCount,
    addToCart,
    removeFromCart,
    cartTotal,
    data: visibleItems,
    search,
    setSearch,
    isCartOpen,
    toggleCart,
    closeCart,
  };

  return (
    <div className="App">
      <AppContext.Provider value={state}>
        <Header userName={userName} />

        <main>
          <div className="mainContainer">
            <div className="banner">
              <BannerName name={userName} discount={"20"} more={"#menu"} />
              <img
                src={deliveryCourierImg}
                alt="Food delivery courier"
                className="deliveryPic"
              />
            </div>

            <div className="dishContainer" id="menu">
              <div className="menuCard">
                <SubMenuContainer
                  title="Menu Category"
                  onViewAll={showAllItems}
                />
              </div>

              <div className="rowContainer">
                {MenuItems.map((item) => (
                  <div key={item.id} onClick={() => filterByCategory(item)}>
                    <MenuCard
                      imgSrc={item.imgSrc}
                      name={item.name}
                      isActive={activeCategory === item.itemId}
                    />
                  </div>
                ))}
              </div>

              {visibleItems.length === 0 ? (
                <p className="emptyMenu">No dishes match your search.</p>
              ) : (
                <div className="dishItemContainer">
                  {visibleItems.map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {isCartOpen && (
            <div
              className="cartBackdrop"
              onClick={closeCart}
              aria-hidden="true"
            />
          )}

          <div className={`rightMenu ${isCartOpen ? "active" : ""}`}>
            <button
              type="button"
              className="cartCloseBtn"
              onClick={closeCart}
              aria-label="Close cart"
            >
              ×
            </button>
            <div className="debitCardContainer">
              <div className="debitCard">
                <DebitCard />
              </div>
            </div>
            <div className="cartCheckOutContainer">
              <div className="cartContainer">
                <SubMenuContainer title="Your Cart" showViewAll={false} />

                <div className="cartItems">
                  {cart.length === 0 ? (
                    <p className="emptyCart">Your cart is empty.</p>
                  ) : (
                    cart.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))
                  )}
                </div>
              </div>

              <div className="totalSection">
                <h3>Total</h3>
                <p>
                  <span>$ </span> {cartTotal.toFixed(2)}
                </p>
              </div>

              <button
                className="checkOut"
                type="button"
                onClick={checkout}
                disabled={cart.length === 0}
              >
                Check Out
              </button>

              {orderMessage && (
                <p className="orderMessage" role="status">
                  {orderMessage}
                </p>
              )}
            </div>
          </div>
        </main>
      </AppContext.Provider>
    </div>
  );
}