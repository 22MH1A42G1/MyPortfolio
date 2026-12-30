"use client";
import { useState, useRef, type CSSProperties, type PointerEvent } from "react";
import {
  Building2,
  GraduationCap,
  School,
  Cloud,
  BriefcaseBusiness,
  BrainCircuit,
  ServerCog,
  MapPin,
  Plus,
  Minus,
  LocateFixed,
  Layers,
  Map as MapIcon,
  List,
  CodeXml,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { journey } from "./content";

const icons = {
  school: School,
  college: GraduationCap,
  cloud: Cloud,
  devops: ServerCog,
  case: BriefcaseBusiness,
  ai: BrainCircuit,
};
const clamp = (v: number, limit: number) =>
  Math.max(-limit, Math.min(limit, v));
export default function Journey({
  onProject,
}: {
  onProject: (i: number) => void;
}) {
  const [selected, select] = useState(2),
    [list, setList] = useState(false),
    [tilt, setTilt] = useState(true);
  const [zoom, setZoom] = useState(1),
    [pos, setPos] = useState([0, 0]);
  const [drag, setDrag] = useState(false);
  const origin = useRef([0, 0, 0, 0]);
  const stop = journey[selected];
  const Icon = icons[stop.icon as keyof typeof icons];
  function focus(i: number, z: number) {
    const stop = journey[i];
    const limit = (z - 1) * 48;
    setPos([clamp((50 - stop.x) * z, limit), clamp((50 - stop.y) * z, limit)]);
  }
  function choose(i: number) {
    select(i);
    focus(i, zoom);
  }
  function rescale(level: number) {
    setZoom(level);
    focus(selected, level);
  }
  function begin(e: PointerEvent<HTMLDivElement>) {
    if (zoom === 1 || (e.target as HTMLElement).closest("button")) return;
    origin.current = [e.clientX, e.clientY, ...pos];
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag(true);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!drag) return;
    const [x, y, l, t] = origin.current,
      limit = (zoom - 1) * 48;
    setPos([
      clamp(l + ((e.clientX - x) * 100) / e.currentTarget.clientWidth, limit),
      clamp(t + ((e.clientY - y) * 100) / e.currentTarget.clientHeight, limit),
    ]);
  }
  return (
    <section id="journey" className="section band">
      <div className="wrap">
        <div className="eyebrow">Education &amp; experience</div>
        <div className="section-head">
          <h2>
            My journey<span>.</span>
          </h2>
          <div className="seg map-tabs">
            <button aria-pressed={!list} onClick={() => setList(false)}>
              <MapIcon size={17} />
              Map
            </button>
            <button aria-pressed={list} onClick={() => setList(true)}>
              <List size={17} />
              Timeline
            </button>
          </div>
        </div>
        <div className="travel">
          {list ? (
            <div className="stop-list" aria-label="Education and internships">
              {journey.map((item, i) => {
                const ItemIcon = icons[item.icon as keyof typeof icons];
                return (
                  <button
                    key={item.title}
                    onClick={() => choose(i)}
                    aria-pressed={selected === i}
                  >
                    <ItemIcon size={22} />
                    <strong>{item.title}</strong>
                    <span>{item.time}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className={
                "map" + (zoom > 1 ? " zoom" : "") + (drag ? " dragging" : "")
              }
              onPointerDown={begin}
              onPointerMove={move}
              onPointerUp={() => setDrag(false)}
              onPointerCancel={() => setDrag(false)}
            >
              <div
                className="landscape"
                style={
                  {
                    "--tilt": tilt ? "15deg" : "0deg",
                    "--scale": zoom,
                    "--px": pos[0] + "%",
                    "--py": pos[1] + "%",
                  } as CSSProperties
                }
              >
                <img
                  src="/assets/map.webp"
                  alt="Illustrated coastal map of education and work milestones"
                  loading="lazy"
                  draggable={false}
                  width="1536"
                  height="1024"
                />
                <svg
                  className="paths"
                  viewBox="0 0 1536 1024"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    id="road"
                    d="M300 455L284 534Q258 661 220 658Q432 714 562 595Q623 578 683 584Q751 572 758 537Q781 461 895 468Q1018 489 1022 422Q1025 374 1090 358Q1165 325 1119 271Q1128 146 1248 123L1280 266 M960 472Q935 542 984 574L1100 632Q1054 694 1055 800Q1036 834 882 813L821 804L797 738M819 412L784 458L755 512Q658 435 539 444Q495 447 487 363Q425 324 364 315Q279 276 344 236Q420 226 440 169L520 235 M346 236L288 180"
                  />
                  <use href="#road" className="road-blue" />
                  <use href="#road" className="road-dashes" />
                </svg>
                {journey.map((j, i) => {
                  const P = icons[j.icon as keyof typeof icons];
                  return (
                    <div
                      key={j.pin}
                      className="pin-position"
                      style={{ left: j.x + "%", top: j.y + "%" }}
                    >
                      <button
                        className="pin"
                        aria-label={j.title}
                        aria-pressed={i === selected}
                        title={j.title}
                        onClick={() => choose(i)}
                      >
                        <span className="drop">
                          <P size={19} />
                        </span>
                        <span className="caption">{j.pin}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
              <button
                className="map-toggle"
                onClick={() => setTilt(!tilt)}
                aria-label={tilt ? "Switch to flat map" : "Switch to 3D map"}
              >
                <Layers size={16} />
                {tilt ? "2D" : "3D"}
              </button>
              <div className="map-tools">
                <button
                  onClick={() => rescale(zoom + 0.5)}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                >
                  <Plus />
                </button>
                <button
                  aria-label="Zoom out"
                  disabled={zoom <= 1}
                  onClick={() => rescale(zoom - 0.5)}
                >
                  <Minus />
                </button>
                <button
                  aria-label="Reset map"
                  onClick={() => {
                    rescale(1);
                    setTilt(true);
                  }}
                >
                  <LocateFixed />
                </button>
              </div>
              <span className="map-label">Illustrated map · Not to scale</span>
            </div>
          )}
          <div className="stop-panel">
            <div className="milestone" key={stop.title} aria-live="polite">
              <div className="pin-heading">
                <span>
                  <Icon />
                </span>
                <span>{stop.time}</span>
              </div>
              <span className="small kind">{stop.kind}</span>
              <h3>{stop.title}</h3>
              <div className="geo">
                {selected < 4 ? <MapPin size={17} /> : <Building2 size={17} />}
                {stop.location}
              </div>
              <p>{stop.description}</p>
              {stop.project !== undefined && (
                <button
                  className="text-link"
                  onClick={() => onProject(stop.project!)}
                >
                  <CodeXml size={18} />
                  View related project
                </button>
              )}
            </div>
            <div className="stop-nav">
              <button
                aria-label="Previous stop"
                onClick={() =>
                  choose((selected + journey.length - 1) % journey.length)
                }
              >
                <ChevronLeft size={20} />
              </button>
              <div>
                {journey.map((j, i) => (
                  <button
                    key={j.time}
                    aria-label={"Go to " + j.title}
                    aria-pressed={i === selected}
                    onClick={() => choose(i)}
                  >
                    <i />
                  </button>
                ))}
              </div>
              <button
                aria-label="Next stop"
                onClick={() => choose((selected + 1) % journey.length)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
