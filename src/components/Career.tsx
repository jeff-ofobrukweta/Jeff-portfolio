import { career } from "../data/career";

const START = 2017;
const END = 2027;
const pct = (v: number) => ((v - START) / (END - START)) * 100;
const ticks = [2017, 2019, 2021, 2023, 2025, 2027];

export default function Career() {
  return (
    <section className="band" id="career">
      <div className="wrap">
        <div className="sec-h">
          <h2>Career</h2>
          <p>Overlapping bars are real: contract and agency work often ran alongside a main role.</p>
        </div>
        <div className="tl" id="tl">
          {career.map((j, i) => (
            <div className="row" key={j.company}>
              <div className="who">
                <b>{j.company}</b>
                <span>{j.role}</span>
              </div>
              <div className="track">
                <div
                  className={`bar${i === 0 ? " now" : ""}`}
                  style={{ left: `${pct(j.start)}%`, width: `${pct(j.end) - pct(j.start)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="axis">
          {ticks.map((y) => (
            <span key={y}>{y === END ? "Now" : y}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
