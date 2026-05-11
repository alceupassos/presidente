import HomeDashboard from "./sections/HomeDashboard";
import { getHomeOverview } from "../lib/home-overview";

export default async function HomePage() {
  const data = await getHomeOverview();
  return <HomeDashboard data={data} />;
}
