import { eventConfig as c } from "../../config/eventConfig";
import { dateOrdinalWeekday } from "../../utils/dates";
import { reveal } from "../../utils/reveal";
import VelvetFlower from "../art/VelvetFlower";

/** The final page: the velvet rose, thank-you, names, date, venue, Alhamdulillah and a replay link. */
export default function Closing({ onReplay }: { onReplay: () => void }) {
  return (
    <section className="sec s-cream end" aria-labelledby="end-title">
      <div className="sec__in">
        <div className="end__flower rv" ref={reveal}>
          <VelvetFlower className="end__svg" />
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
