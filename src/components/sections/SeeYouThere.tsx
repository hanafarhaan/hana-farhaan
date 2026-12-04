import { eventConfig as c } from "../../config/eventConfig";
import { dateOrdinalWeekday } from "../../utils/dates";
import { reveal } from "../../utils/reveal";
import Artwork from "../art/Artwork";
import PhotoPlaceholder from "../art/PhotoPlaceholder";
import SealArt from "../art/SealArt";
import ArchFrame from "../ui/ArchFrame";

/** The final page: couple photo with the seal, thank-you, names, date, venue, Alhamdulillah and a replay link. */
export default function SeeYouThere({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="sec s-cream end" aria-labelledby="end-title">
      <div className="sec__in">
        <div className="end__photo">
          <ArchFrame variant="outer">
            <Artwork
              slot="couplePhoto"
              alt={`${c.bride} and ${c.groom}`}
              className="arch__img"
              fallback={<PhotoPlaceholder kind="monogram" />}
            />
          </ArchFrame>
          <SealArt palette="ivory" className="end__seal" />
        </div>

        <div className="end__text rv" ref={reveal}>
          <h2 className="end__thanks" id="end-title">
            {c.closing.thanks}
          </h2>
          <p className="end__names">
            <span>{c.bride}</span> <i>&amp;</i> <span>{c.groom}</span>
          </p>
          <p className="end__date">{dateOrdinalWeekday}</p>
          <p className="end__place">{c.venue.name}</p>
          <p className="end__dua" lang="ar">
            {c.closing.dua}
          </p>
        </div>

        <button type="button" className="end__replay" onClick={onReplay}>
          Watch the opening again
        </button>
      </div>
    </section>
  );
}
