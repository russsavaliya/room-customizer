import Bed from "./Bed";
import Sofa from "./Sofa";
import Table from "./Table";
import Chair from "./Chair";
import Bookshelf from "./Bookshelf";
import TVStand from "./TVStand";
import Lamp from "./Lamp";

// Maps a furniture `type` string (as stored in useRoomStore) to the R3F
// component that renders it. Kept separate from furnitureCatalog.js so that
// plain data (labels/colors, used by the store and the UI) never has to
// import Three.js.
export const FURNITURE_COMPONENTS = {
  bed: Bed,
  sofa: Sofa,
  table: Table,
  chair: Chair,
  bookshelf: Bookshelf,
  tvstand: TVStand,
  lamp: Lamp,
};
