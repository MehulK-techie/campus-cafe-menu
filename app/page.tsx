// TODO Task 2: replace the <img> below with next/image (width 1200, height 600, priority).
// TODO Task 4: replace the CalorieTable import with a next/dynamic import that shows
// "Loading calorie table..." while it loads.
import MenuList from "./MenuList";
import CalorieTable from "./CalorieTable";
import { menuItems } from "./menu-data";
import dynamic from "next/dynamic";

const CalorieTable = dynamic(() => import("./CalorieTable"), {
  ssr: false,
  loading: () => <p>Loading calorie table...</p>,
});

const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});


export default function HomePage() {
  return (
    <main>
      <img src="/images/hero.jpg" alt="A table set for a campus lunch" />
      width={1200} height={600} priority
      <p>Welcome to the Campus Cafe! Check out our menu below.</p>
      <h1>Campus Cafe Menu</h1>
      <MenuList items={menuItems} loading={false} />
      <CalorieTable />
    </main>
  );
}
