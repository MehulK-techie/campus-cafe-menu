// TODO Task 1: add a Props type with one field, item (MenuItem), and use it for the
// parameter below.
// TODO Task 2: replace the <img> below with next/image using fill and sizes
// "(max-width: 600px) 100vw, 33vw" and alt={item.name}.
import AddToTray from "./AddToTray";
import { MenuItem } from "./menu-data";

export default function MenuCard({item}: {item: MenuItem}) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={item.image} alt={item.name} />
      </div>
      <h3>{item.name}</h3>
      <p>Rs. {item.price}</p>
      <AddToTray name={item.name} />
    </div>
  );
}
