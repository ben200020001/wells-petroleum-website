/**
 * Wells images imported via Vite so URLs are content-hashed — avoids stale
 * browser cache showing old remote assets.
 *
 * Optional production URLs: set keys in `src/data/siteMedia.overrides.json`
 * or `VITE_SITE_MEDIA_JSON` (see `src/config/siteMedia.js`).
 */
import { resolveWellsKey } from "@/config/siteMedia";
import bulk from "./bulk.png";
import event1 from "./event1.png";
import event2 from "./event2.png";
import event3 from "./event3.png";
import event4 from "./event4.png";
import fueling from "./fueling.png";
import heroFillingStation from "./hero-filling-station.png";
import haulage from "./haulage.png";
import lpg from "./lpg.png";
import oils from "./oils.png";
import operations from "./operations.png";
import payment from "./payment.png";
import prestige from "./prestige.png";
import heroSaltMining from "./hero-salt-mining.png";
import salt from "./salt.png";
import stations from "./stations.png";
import team from "./team.png";

export const WELLS = {
  bulk: resolveWellsKey("bulk", bulk),
  event1: resolveWellsKey("event1", event1),
  event2: resolveWellsKey("event2", event2),
  event3: resolveWellsKey("event3", event3),
  event4: resolveWellsKey("event4", event4),
  fueling: resolveWellsKey("fueling", fueling),
  heroFillingStation: resolveWellsKey("heroFillingStation", heroFillingStation),
  haulage: resolveWellsKey("haulage", haulage),
  lpg: resolveWellsKey("lpg", lpg),
  oils: resolveWellsKey("oils", oils),
  operations: resolveWellsKey("operations", operations),
  payment: resolveWellsKey("payment", payment),
  prestige: resolveWellsKey("prestige", prestige),
  heroSaltMining: resolveWellsKey("heroSaltMining", heroSaltMining),
  salt: resolveWellsKey("salt", salt),
  stations: resolveWellsKey("stations", stations),
  team: resolveWellsKey("team", team),
};
