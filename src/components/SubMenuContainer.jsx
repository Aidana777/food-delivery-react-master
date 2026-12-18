import { ChevronRightRounded } from "@mui/icons-material";

function SubMenuContainer({
  title = "Menu Category",
  onViewAll,
  showViewAll = true,
}) {
  return (
    <div className="subMenuContianer">
      <h3>{title}</h3>
      {showViewAll && (
        <button type="button" className="viewAll" onClick={onViewAll}>
          <p>View All</p>
          <i>
            <ChevronRightRounded />
          </i>
        </button>
      )}
    </div>
  );
}

export default SubMenuContainer;