import { SearchRounded, ShoppingCartRounded } from "@mui/icons-material";
import { useAppState } from "../context";
import userAvatar from "../assets/images/user_avatar_1797594845764.jpg";

function Header({ userName = "Guest" }) {
  const { cartItemCount, search, setSearch, toggleCart } = useAppState();
  const hasItems = cartItemCount > 0;

  return (
    <header>
      <div className="inputBox">
        <SearchRounded className="searchIcon" />
        <input
          type="text"
          placeholder="Search"
          aria-label="Search dishes"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="shoppingCart"
        onClick={toggleCart}
        aria-label={`Toggle cart (${cartItemCount} items in cart)`}
      >
        <ShoppingCartRounded className="cart" />
        <div className={hasItems ? "cart_content" : "noCartItem"}>
          <p>{cartItemCount}</p>
        </div>
      </button>

      <div className="profileContainer">
        <div className="imgBox">
          <img src={userAvatar} alt={`${userName}'s profile`} />
        </div>
        <h2 className="userName">{userName}</h2>
      </div>
    </header>
  );
}

export default Header;