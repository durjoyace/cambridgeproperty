import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import drawing from "@/assets/story-street-study.svg";

export const studySource = "/uploads/17-story-street.webp";

export default function StreetStudy({ src }: { src: string }) {
  const [split, setSplit] = useState(38);
  return (
    <figure className="study">
      <div className="comparison">
        <img src={src} loading="lazy" alt="Rendering of the Harriet Jacobs House beside the proposed development on Story Street" />
        <img src={drawing} loading="lazy" alt="" style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }} />
        <span className="divider" aria-hidden style={{ left: split + "%" }}>
          <ChevronsLeftRight size={20}/>
        </span>
        <input type="range" min="0" max="100" value={split}
          aria-label="Compare the illustration and the proposed development rendering"
          aria-valuetext={split + "% illustration, " + (100-split) + "% rendering"}
          onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
      </div>
      <figcaption>
        <button onClick={() => setSplit(100)}>Illustration</button>
        <button onClick={() => setSplit(38)}>Compare</button>
        <button onClick={() => setSplit(0)}>Rendering</button>
      </figcaption>
    </figure>
  );
}
