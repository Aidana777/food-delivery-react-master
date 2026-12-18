import { useState } from "react";
import { AddRounded, Favorite, StarRounded } from "@mui/icons-material";
import { useAppState } from "../context";
import { CATEGORY_FALLBACKS } from "../data";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function ItemCard({ item }) {
  const { id, itemId, imgSrc, name, price, ratings } = item;
  const { addToCart } = useAppState();

  const [isFavorite, setIsFavorite] = useState(false);
  const [currentValue, setCurrentValue] = useState(Math.floor(ratings));

  const handleImageError = (e) => {
    const fallback = CATEGORY_FALLBACKS[itemId];
    if (fallback && e.currentTarget.dataset.fallbackApplied !== "true") {
      e.currentTarget.dataset.fallbackApplied = "true";
      e.currentTarget.src = fallback;
    }
  };

  return (
    <div className="itemCard" id={id}>
      <button
        type="button"
        className={classNames("isFavourite", isFavorite && "active")}
        onClick={() => setIsFavorite(!isFavorite)}
        aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      >
        <Favorite />
      </button>

      <div className="imgBox">
        <img
          src={imgSrc}
          alt={name}
          className="itemImg"
          onError={handleImageError}
        />
      </div>

      <div className="itemContent">
        <h3 className="itemName">{name}</h3>
        <div className="bottom">
          <div className="ratings">
            {Array.from({ length: 5 }).map((_, i) => (
              <i
                key={i}
                className={`rating ${currentValue > i ? "orange" : "gray"}`}
                onClick={() => setCurrentValue(i + 1)}
              >
                <StarRounded />
              </i>
            ))}
            <h3 className="price">
              <span>$ </span>
              {Number(price).toFixed(2)}
            </h3>
          </div>
          <button
            type="button"
            className="addToCart"
            onClick={() => addToCart(item)}
            aria-label={`Add ${name} to cart`}
          >
            <AddRounded />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;