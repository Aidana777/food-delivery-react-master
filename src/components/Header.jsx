import { SearchRounded, ShoppingCartRounded } from "@mui/icons-material";
import { useAppState } from "../context";

function Header({ userName = "Guest" }) {
  const { cartItemCount, search, setSearch } = useAppState();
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

      <div className="shoppingCart" aria-label={`${cartItemCount} items in cart`}>
        <ShoppingCartRounded className="cart" />
        <div className={hasItems ? "cart_content" : "noCartItem"}>
          <p>{cartItemCount}</p>
        </div>
      </div>

      <div className="profileContainer">
        <div className="imgBox">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/food-delivery-37c59.appspot.com/o/Images%2Fprofile.jpg?alt=media&token=36821495-39b9-4145-bde3-16c47c6ff937"
            alt={`${userName}'s profile`}
          />
        </div>
        <h2 className="userName">{userName}</h2>
      </div>
    </header>
  );
}

export default Header;