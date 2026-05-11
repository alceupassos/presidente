import { getLiveOverview } from "../../lib/live-overview";
import TickerClient from "./TickerClient";

export default async function Ticker() {
  const overview = await getLiveOverview();
  const items = (overview?.ticker_items ?? []).map((item) => ({
    source: item.source,
    title: item.title,
    url: item.url,
  }));

  if (!items.length) {
    return null;
  }

  return <TickerClient items={items} />;
}
