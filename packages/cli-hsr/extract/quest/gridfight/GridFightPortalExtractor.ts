import _ from "lodash";
import type { GridFightNpcConfig } from "schema/GridFightNpcConfig";
import type { GridFightPortalBuff } from "schema/GridFightPortalBuff";
import type { GridFightPresentConfig } from "schema/GridFightPresentConfig";
import type { GridFightSeasonPortal } from "schema/GridFightSeasonPortal";
import type { HsrGridFightPortal } from "@game/games/hsr/quest/gridfight";
import TextMap from "../../../text";
import { gridFightSeasonIds, gridFightUrl, readExcel, tag, values } from "./common";

export class GridFightPortalExtractor {
  private lang: string;
  constructor(lang: string) {
    this.lang = lang;
  }

  portals: GridFightPortalBuff[] = [];
  seasons: GridFightSeasonPortal[] = [];
  presents: GridFightPresentConfig[] = [];
  npcs: GridFightNpcConfig[] = [];

  async init() {
    this.portals = await readExcel("GridFightPortalBuff");
    this.seasons = await readExcel("GridFightSeasonPortal");
    this.presents = await readExcel("GridFightPresentConfig");
    this.npcs = await readExcel("GridFightNpcConfig");
    await TextMap.loadMap(this.lang);
  }

  getPortalList(): HsrGridFightPortal[] {
    const seasonsByPortal = _.groupBy(this.seasons, s => s.PortalID);
    const npcById = Object.fromEntries(this.npcs.map(n => [n.ID, n]));
    const presents = this.presents.map(p => {
      const presentName = TextMap.getText(this.lang, p.PresentName?.Hash);
      tag(this.lang, p.PresentName?.Hash, "GridFightPresentConfig", "gridfight_portal", p.ID, [], presentName);
      tag(this.lang, p.PresentDesc?.Hash, "GridFightPresentConfig", "gridfight_portal", p.ID, [], presentName);
      return {
        id: p.ID,
        code: p.ID + "",
        name: presentName,
        desc: TextMap.getText(this.lang, p.PresentDesc?.Hash),
        bonusId: p.BonusID,
        shortenType: p.ShortenType,
      };
    });

    const data = this.portals.flatMap(d => {
      const portalName = TextMap.getText(this.lang, d.PortalBuffTitle?.Hash);
      tag(this.lang, d.PortalBuffTitle?.Hash, "GridFightPortalBuff", "gridfight_portal", d.ID, [], portalName);
      tag(this.lang, d.PortalBuffDesc?.Hash, "GridFightPortalBuff", "gridfight_portal", d.ID, [], portalName);

      const npcs = (d.ShowNpcIDList || [])
        .map(id => {
          const n = npcById[id];
          if (!n) return undefined;
          tag(this.lang, n.NpcName?.Hash, "GridFightNpcConfig", "gridfight_portal", d.ID, [], portalName);
          tag(this.lang, n.NpcDesc?.Hash, "GridFightNpcConfig", "gridfight_portal", d.ID, [], portalName);
          return {
            id: n.ID,
            code: n.ID + "",
            name: TextMap.getText(this.lang, n.NpcName?.Hash),
            desc: TextMap.getText(this.lang, n.NpcDesc?.Hash),
            icon: gridFightUrl(n.Icon),
            roundIcon: n.RoundIcon ? gridFightUrl(n.RoundIcon) : undefined,
          };
        })
        .filter((n): n is NonNullable<typeof n> => !!n);

      const portal: HsrGridFightPortal = {
        id: d.ID,
        code: d.ID + "",
        name: portalName,
        icon: gridFightUrl(d.IconPath),
        desc: TextMap.getText(this.lang, d.PortalBuffDesc?.Hash),
        params: d.EffectParamList?.length ? values(d.EffectParamList) : undefined,
        inBook: d.IfInBook,
        npcIds: d.ShowNpcIDList?.length ? d.ShowNpcIDList : undefined,
        npcs: npcs.length ? npcs : undefined,
        showBonusId: d.ShowBonusID,
        showBonusIds: d.ShowBonusIDList?.length ? d.ShowBonusIDList : undefined,
        delayedShowBonus: d.DelayedShowBonus?.length ? d.DelayedShowBonus : undefined,
        refTraitIds: d.PortalGameRefTrait?.length ? d.PortalGameRefTrait : undefined,
        presents: d.ID === 134 && presents.length ? presents : undefined,
      };
      return gridFightSeasonIds((seasonsByPortal[d.ID] ?? []).map(s => s.SeasonID))
        .map(seasonId => ({ ...portal, seasonId }));
    });

    return _.sortBy(data, ["id", "seasonId"]);
  }
}
