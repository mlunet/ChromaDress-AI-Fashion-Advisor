// Three garments on a rail. Decorative: the sign-in screen works without it.
// Colors are CSS variables in globals.css, one Wada combination for each theme.

export function SignInIllustration() {
  return (
    <div aria-hidden="true">
      <svg aria-hidden="true" viewBox="0 0 358 186" className="h-42 w-full">
        <path
          className="stroke-(--hanger)"
          d="M4 10H354"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Sweater />
        <Trousers />
        <Jacket />
      </svg>
      <ul className="mx-auto mt-1.5 grid w-full max-w-[20.1875rem] grid-cols-3 text-center text-xs text-muted">
        <li>
          <span className="dark:hidden">Ecru</span>
          <span className="hidden dark:inline">Sulpher Yellow</span>
        </li>
        <li>
          <span className="dark:hidden">Dark Tyrian Blue</span>
          <span className="hidden dark:inline">Light Glaucous Blue</span>
        </li>
        <li>
          <span className="dark:hidden">Raw Sienna</span>
          <span className="hidden dark:inline">Coral Red</span>
        </li>
      </ul>
    </div>
  );
}

function Hook() {
  return (
    <path
      className="stroke-(--hanger)"
      d="M0 34V22C0 17 6 16 6 10C6 3 -5 3 -5 10"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

function Sweater() {
  return (
    <g transform="translate(62 0)">
      <Hook />
      <path
        className="fill-(--sweater-shade)"
        d="M-13 34 C-8 29 8 29 13 34 C9 46 -9 46 -13 34 Z"
      />
      <path
        className="stroke-(--hanger)"
        d="M-19 40 L0 33 L19 40"
        fill="none"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        className="fill-(--sweater) stroke-(--sweater-shade)"
        d="M-13 34 C-22 37 -32 39 -38 46 C-45 56 -47 82 -51 122 L-52.500 138 C-49 141 -43 141.500 -39.500 140 C-37 118 -34 98 -31 80 C-30 100 -32 122 -33 150 C-14 154 14 154 33 150 C32 122 30 100 31 80 C34 98 37 118 39.500 140 C43 141.500 49 141 52.500 138 L51 122 C47 82 45 56 38 46 C32 39 22 37 13 34 C9 46 -9 46 -13 34 Z"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        className="fill-(--sweater-shade)"
        d="M31 80 C30 100 32 122 33 150 C29 151 25 151.500 21 152 C27 128 27 104 31 80 Z"
        opacity=".55"
      />
      <path
        className="fill-(--sweater-shade)"
        d="M-31 80 C-28 94 -27 110 -28 124 C-31 110 -31 96 -31 80 Z"
        opacity=".55"
      />
      <g
        className="stroke-(--sweater-shade)"
        fill="none"
        strokeWidth="1.100"
        strokeLinecap="round"
      >
        <path d="M-31 80 C-31 66 -29 52 -23 41 M31 80 C31 66 29 52 23 41" />
        <path d="M-51 129 C-47 131.500 -43 132 -38.600 131 M51 129 C47 131.500 43 132 38.600 131" />
        <path d="M-33 142 C-14 146 14 146 33 142" />
        <path
          d="M-44 92 C-41 96 -38 97 -35 95 M44 92 C41 96 38 97 35 95"
          opacity=".8"
        />
        <g opacity=".7">
          <path d="M-28 143.5 v7" />
          <path d="M-24 143.5 v7" />
          <path d="M-20 143.5 v7" />
          <path d="M-16 145.1 v7" />
          <path d="M-12 145.1 v7" />
          <path d="M-8 145.1 v7" />
          <path d="M-4 145.1 v7" />
          <path d="M0 145.1 v7" />
          <path d="M4 145.1 v7" />
          <path d="M8 145.1 v7" />
          <path d="M12 145.1 v7" />
          <path d="M16 145.1 v7" />
          <path d="M20 143.5 v7" />
          <path d="M24 143.5 v7" />
          <path d="M28 143.5 v7" />
        </g>
      </g>
      <path
        className="stroke-(--sweater-light)"
        d="M-13 34 C-9 46 9 46 13 34"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        className="stroke-(--sweater-shade)"
        d="M-12.500 36.500 C-8 46.500 8 46.500 12.500 36.500"
        fill="none"
        strokeWidth="1"
      />
    </g>
  );
}

function Trousers() {
  return (
    <g transform="translate(179 0)">
      <Hook />
      <path
        className="stroke-(--hanger)"
        d="M-27 37 H27"
        strokeWidth="2.500"
        strokeLinecap="round"
      />
      <path
        className="fill-(--trousers) stroke-(--trousers-edge)"
        d="M-27 44 C-9 42.500 9 42.500 27 44 L28.500 54 C32 72 32 86 31 98 L26 180 C20 181.500 13 181.500 7 180 L2 98 C1.500 92 1 89 0 87 C-1 89 -1.500 92 -2 98 L-7 180 C-13 181.500 -20 181.500 -26 180 L-31 98 C-32 86 -32 72 -28.500 54 Z"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        className="fill-(--trousers-shade)"
        d="M0 87 C3 110 6 145 9 180 L7 180 L2 98 C1.500 92 1 89 0 87 Z"
      />
      <path
        className="fill-(--trousers-shade)"
        d="M14 62 C17 100 16 140 16.500 180.500 L26 180 L31 98 C32 86 32 72 28.500 54 C24 58 19 60 14 62 Z"
        opacity=".45"
      />
      <g
        className="stroke-(--trousers-line)"
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
      >
        <path d="M-28.200 53 C-9 51.500 9 51.500 28.200 53" />
        <path d="M0 53 V76 C0 81 -3 84 -7 85" />
        <path d="M-28.500 64 C-22 65 -18 60 -17 53 M28.500 64 C22 65 18 60 17 53" />
        <path
          d="M-14 62 C-15 100 -16 140 -16.500 178 M14 62 C15 100 16 140 16.500 178"
          opacity=".75"
        />
        <path d="M-17 43.500 v9.500 M17 43.500 v9.500 M-6 43 v9.500" />
        <path d="M-26 175 H-7.500 M7.500 175 H26" opacity=".7" />
      </g>
      <circle className="fill-(--trousers-line)" cx="4" cy="48" r="1.800" />
      <g className="fill-(--hanger)">
        <rect x="-23" y="33" width="7" height="14" rx="2" />
        <rect x="16" y="33" width="7" height="14" rx="2" />
      </g>
    </g>
  );
}

function Jacket() {
  return (
    <g transform="translate(296 0)">
      <Hook />
      <path
        className="fill-(--jacket-inside)"
        d="M-14 33 C-8 29 8 29 14 33 L0 58 Z"
      />
      <path
        className="stroke-(--hanger)"
        d="M-19 41 L0 33 L19 41"
        fill="none"
        strokeWidth="1.600"
        strokeLinecap="round"
      />
      <path
        className="fill-(--jacket) stroke-(--jacket-shade)"
        d="M-14 33 C-23 37 -34 39 -40 46 C-48 57 -50 86 -54 130 L-55.500 147 C-51 150 -45 150.500 -41.500 149 C-39 126 -36 104 -33 84 C-32 106 -34 134 -35.500 166 C-14 170 14 170 35.500 166 C34 134 32 106 33 84 C36 104 39 126 41.500 149 C45 150.500 51 150 55.500 147 L54 130 C50 86 48 57 40 46 C34 39 23 37 14 33 L0 58 Z"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        className="fill-(--jacket-shade)"
        d="M33 84 C32 106 34 134 35.500 166 C31 167 27 167.500 23 168 C30 140 29 112 33 84 Z"
        opacity=".5"
      />
      <path
        className="fill-(--jacket-shade)"
        d="M-33 84 C-30 100 -29 118 -31 134 C-33 118 -33 102 -33 84 Z"
        opacity=".5"
      />
      <g
        className="stroke-(--jacket-shade)"
        fill="none"
        strokeWidth="1.100"
        strokeLinecap="round"
      >
        <path d="M-33 84 C-33 68 -31 53 -24 42 M33 84 C33 68 31 53 24 42" />
        <path d="M-54 138 C-50 140.500 -45 141 -40.500 140 M54 138 C50 140.500 45 141 40.500 140" />
        <path d="M0 58 V168.500 M5 62 V167" />
        <path d="M-35.200 160 C-14 164 14 164 35.200 160" opacity=".7" />
        <path
          d="M-46 98 C-43 103 -40 104 -37 101 M46 98 C43 103 40 104 37 101"
          opacity=".8"
        />
      </g>
      <g transform="scale(1 1)">
        <path
          className="fill-(--jacket) stroke-(--jacket-shade)"
          d="M8 74 H27 V92 C27 95 25 96 23 96 H12 C10 96 8 95 8 92 Z"
          strokeWidth="1.100"
        />
        <path
          className="fill-(--jacket-light) stroke-(--jacket-shade)"
          d="M8 74 H27 V79 L17.500 82.500 L8 79 Z"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          className="fill-(--jacket) stroke-(--jacket-shade)"
          d="M8 120 H30 L30.800 148 C30.800 151 29 152 26 152 H12 C9 152 8 151 8 148 Z"
          strokeWidth="1.100"
        />
        <path
          className="stroke-(--jacket-shade)"
          d="M8 126 H30.200"
          strokeWidth="1"
          fill="none"
        />
      </g>
      <g transform="scale(-1 1)">
        <path
          className="fill-(--jacket) stroke-(--jacket-shade)"
          d="M8 74 H27 V92 C27 95 25 96 23 96 H12 C10 96 8 95 8 92 Z"
          strokeWidth="1.100"
        />
        <path
          className="fill-(--jacket-light) stroke-(--jacket-shade)"
          d="M8 74 H27 V79 L17.500 82.500 L8 79 Z"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          className="fill-(--jacket) stroke-(--jacket-shade)"
          d="M8 120 H30 L30.800 148 C30.800 151 29 152 26 152 H12 C9 152 8 151 8 148 Z"
          strokeWidth="1.100"
        />
        <path
          className="stroke-(--jacket-shade)"
          d="M8 126 H30.200"
          strokeWidth="1"
          fill="none"
        />
      </g>
      <g
        className="stroke-(--jacket-shade) fill-(--jacket-light)"
        strokeWidth="1.100"
        strokeLinejoin="round"
      >
        <path d="M-14 33 L-23 42 L-17 47 L-20 52 L-5 59 L0 58 Z" />
        <path d="M14 33 L23 42 L17 47 L20 52 L5 59 L0 58 Z" />
      </g>
      <circle className="fill-(--jacket-button)" cx="0" cy="70" r="2.200" />
      <circle className="fill-(--jacket-button)" cx="0" cy="92" r="2.200" />
      <circle className="fill-(--jacket-button)" cx="0" cy="114" r="2.200" />
      <circle className="fill-(--jacket-button)" cx="0" cy="136" r="2.200" />
    </g>
  );
}
