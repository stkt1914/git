import { useId } from "react";
import type { NewsCategory } from "@/types/news";

function repeat(n: number, draw: (i: number) => React.ReactNode) {
  return Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);
}

function Harbor() {
  return (
    <>
      <circle cx="507" cy="137" r="105" fill="#e75232" />
      <path
        fill="#f5e6cc"
        d="M337 83l230 -3 85 4-211 3zm110 22 277 -4v5zM0 59l205 4 78 6H0z"
      />
      <path
        fill="#9caea5"
        d="M0 160l107 -38 40 5 40 -12 83 43 68 4 59 30 138 -20 73 -39 23 4 54 -29 35 9v99H0Z"
      />
      <path
        fill="#50777a"
        d="M0 146l68 -4 57 19 72 12 82 32 184 6 120 -32 44 -6 93 -34v97H0Z"
      />
      <path fill="#285667" d="M0 200h720v140H0z" />
      <g fill="#f3ddbb">
        {repeat(65, (i) => (
          <rect
            x={((i * 137) % 740) - 50}
            y={201 + ((i * 47) % 140)}
            width={12 + ((i * 33) % 94)}
            height={(i % 3) + 0.6}
            opacity=".52"
          />
        ))}
      </g>
      <g fill="#fa9260">
        {repeat(27, (i) => (
          <rect
            x={426 + ((i * 51) % 105)}
            y={202 + i * 5}
            width={89 - i * 2}
            height="3"
          />
        ))}
      </g>
      <g fill="#163543">
        {[32, 106, 160].map((x, i) => (
          <g key={x} transform={`translate(${x} 205) scale(${1 - i * 0.19})`}>
            <path d="M-20 0L0 -151H5L21 0H13L2 -109 -12 0Z M-30 -99L116 -115V-110L-30 -92Z" />
            <path
              stroke="#163543"
              fill="none"
              strokeWidth="2"
              d="M-30 -99L2 -151 112 -114M2 -151L68 -109M86 -110v42h5v-42M-17 -14l33 -38m-33 0 33 38"
            />
          </g>
        ))}
        <path d="M0 181h37v-11h46v21h76v-16h28v19h32v19H0ZM720 169l-50 18 -105 22h155z" />
        <path d="M305 59q13 -1 19 9 6 -14 23 -16 -14 5 -22 24 -6 -12 -20 -17m-36 41q9 -2 15 5 2 -8 14 -10 -9 5 -13 15z" />
      </g>
      <g transform="translate(106 143)">
        <path fill="#102936" d="M0 69H48V54H344L420 38 382 110H45Z" />
        <path fill="#cf4930" d="M30 100H389L380 112H47Z" />
        <path fill="#fff1d6" d="M56 66V16H46V8H114V16H109V66Z" />
        <path
          stroke="#102936"
          strokeWidth="4"
          d="M76 9V-29M60 -17H90M91 14V-10M66 0H80M385 49V15"
        />
        {repeat(4, (i) => (
          <path
            fill="#163543"
            transform={`translate(61 ${14 + i * 11})`}
            d="M0 0h42v4H0z"
          />
        ))}
        {repeat(15, (i) => (
          <g
            transform={`translate(${113 + (i % 5) * 47} ${45 - Math.floor(i / 5) * 20})`}
          >
            <rect
              width="46"
              height="19"
              fill={
                ["#c2492c", "#d69850", "#295266", "#ea663d", "#133344"][
                  ((i * 3) % 7) % 5
                ]
              }
            />
            {repeat(9, (j) => (
              <path
                stroke="#122b3477"
                strokeWidth="2"
                d={`M${3 + j * 5} 2v15`}
              />
            ))}
          </g>
        ))}
        <path
          fill="#fff1d6"
          d="M369 110l52 -15 -16 10 75 -5 -95 14H-112l127 -8 35 4z"
        />
      </g>
      <path
        fill="#102936"
        d="M0 286l140 -3 120 9 161 -2 -45 6 211 -4 -42 8 175 -7v47H0Z"
      />
      {repeat(16, (i) => (
        <rect
          fill="#709091"
          x={(i * 159) % 730}
          y={299 + ((i * 29) % 40)}
          width={30 + i * 5}
          height="2"
        />
      ))}
    </>
  );
}

function Circuit() {
  return (
    <g transform="translate(360 170) rotate(-28)" fill="#132f38">
      <rect x="-490" y="-400" width="980" height="800" fill="#85aca9" />
      {repeat(4, (i) => (
        <g transform={`rotate(${90 * i})`}>
          {repeat(13, (j) => (
            <g transform={`translate(${j * 14 - 84} 0)`}>
              <path
                d={`M0 100v${50 + Math.abs(j - 6) * 9}l${(j - 6) * 17} 88v180`}
                stroke="#204856"
                strokeWidth="4"
                fill="none"
              />
              <rect y="95" width="6" height="34" fill="#f7e4b4" />
              <circle cy={150 + Math.abs(j - 6) * 9} r="4" />
            </g>
          ))}
        </g>
      ))}
      <rect x="-110" y="-110" width="220" height="220" rx="10" />
      {repeat(6, (i) => (
        <rect
          x={-96 + i * 6}
          y={-96 + i * 6}
          width={192 - i * 12}
          height={192 - i * 12}
          stroke="#91b4b0"
          fill="none"
        />
      ))}
      <rect x="-56" y="-56" width="112" height="112" fill="#ed7349" />
      {repeat(11, (i) => (
        <path
          stroke="#ffdca6"
          d={`M${i * 10 - 50} -50v100M-50 ${i * 10 - 50}h100`}
        />
      ))}
    </g>
  );
}

function Skyline() {
  return (
    <>
      <circle cx="300" cy="134" r="106" fill="#ef973b" />
      {repeat(12, (i) => (
        <g
          transform={`translate(${i * 66 - 30} ${74 + ((i * 109) % 195)}) skewY(-17)`}
        >
          <rect width="84" height="320" fill={i % 2 ? "#2c5260" : "#9d4432"} />
          <rect width="22" height="320" fill="#202f38" />
          {repeat(23, (j) => (
            <rect x="28" y={8 + j * 13} width="47" height="4" fill="#f6cd91" />
          ))}
        </g>
      ))}
    </>
  );
}

export function StoryArt({
  category,
  lead,
}: {
  category: NewsCategory;
  lead: boolean;
}) {
  const grain = useId();
  return (
    <svg
      className="story-art"
      aria-hidden
      viewBox={lead ? "0 0 720 340" : "170 0 380 340"}
      preserveAspectRatio="xMidYMid slice"
    >
      <filter id={grain}>
        <feTurbulence baseFrequency=".52" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="720" height="340" fill="#efdbba" />
      {category === "科技" ? (
        <Circuit />
      ) : category === "经济" ? (
        <Skyline />
      ) : category === "环境" ? (
        <>
          <circle cx="420" cy="116" r="94" fill="#df6039" />
          {repeat(8, (i) => (
            <path
              transform={`translate(0 ${75 + i * 35})`}
              fill={
                [
                  "#bbc4a1",
                  "#86a690",
                  "#577d6c",
                  "#345e53",
                  "#234449",
                  "#183338",
                  "#132e31",
                  "#101f24",
                ][i]
              }
              d={
                i % 2
                  ? "M0 90L198 10 420 92 530 52 720 60v300H0Z"
                  : "M0 0L320 85 462 12 720 120v300H0Z"
              }
            />
          ))}
        </>
      ) : category === "社会" ? (
        <>
          <rect width="720" height="340" fill="#db936c" />
          <circle cx="360" cy="114" r="96" fill="#f6dba2" />
          {repeat(5, (i) => (
            <g
              transform={`translate(${100 + 130 * i} ${100 + Math.abs(i - 2) * 32})`}
              fill={i % 2 ? "#a43924" : "#234254"}
            >
              <circle r="41" />
              <rect x="-59" y="51" width="118" height="220" rx="58" />
            </g>
          ))}
        </>
      ) : category === "防务" ? (
        <>
          <rect width="720" height="340" fill="#264355" />
          {repeat(8, (i) => (
            <circle
              cx="360"
              cy="160"
              r={30 + i * 46}
              stroke="#72959a"
              fill="none"
              strokeWidth="3"
            />
          ))}
          <path fill="#f4deaf" d="M425 8L391 173 295 312 329 147Z" />
          <path fill="#f26539" d="M425 8L391 173 329 147Z" />
          <circle cx="360" cy="160" r="13" fill="#183344" />
        </>
      ) : (
        <Harbor />
      )}
      <rect
        width="720"
        height="340"
        filter={`url(#${grain})`}
        opacity=".32"
        style={{ mixBlendMode: "multiply" }}
      />
    </svg>
  );
}
