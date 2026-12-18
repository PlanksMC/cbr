import styles from "./TopographicLines.module.css";

type Contour = {
  d: string;
  tone?: "faint" | "low" | "index" | "accent";
};

type TopographicLinesProps = {
  className?: string;
  variant?: "blue" | "gold" | "mixed";
  strength?: "subtle" | "medium" | "strong";
};

/*
 * Original contour groups. Each group is a set of nested irregular closed
 * elevation lines rather than a grid or circuit pattern. The paths are kept
 * slightly off-centre so that slices crop them like a terrain chart.
 */
const easternRidge: Contour[] = [
  {
    d: "M 1046 154 C 1112 146 1174 184 1196 240 C 1220 300 1198 362 1150 400 C 1102 438 1030 448 970 420 C 910 392 874 340 882 282 C 890 224 936 178 992 162 C 1010 157 1028 155 1046 154 Z",
    tone: "faint",
  },
  {
    d: "M 1048 184 C 1106 177 1158 210 1176 258 C 1194 306 1174 356 1134 388 C 1092 420 1032 428 982 404 C 932 380 902 334 910 286 C 918 238 956 200 1006 190 C 1020 187 1034 185 1048 184 Z",
    tone: "low",
  },
  {
    d: "M 1052 214 C 1100 208 1142 236 1156 276 C 1170 316 1152 356 1118 382 C 1082 408 1032 414 990 394 C 948 374 924 334 930 294 C 936 254 970 224 1014 218 C 1027 216 1040 215 1052 214 Z",
    tone: "index",
  },
  {
    d: "M 1056 244 C 1094 240 1126 262 1138 294 C 1150 326 1136 358 1106 378 C 1076 398 1034 402 1000 386 C 966 370 946 338 950 304 C 954 272 982 248 1020 246 C 1032 245 1044 244 1056 244 Z",
    tone: "low",
  },
  {
    d: "M 1060 274 C 1088 272 1110 288 1118 312 C 1126 336 1116 360 1094 374 C 1072 388 1042 390 1014 378 C 988 366 972 342 976 316 C 980 292 1000 276 1028 276 C 1039 275 1050 274 1060 274 Z",
    tone: "faint",
  },
  {
    d: "M 1064 302 C 1082 302 1096 312 1100 330 C 1104 346 1096 362 1080 370 C 1064 378 1044 378 1028 370 C 1014 362 1006 348 1008 332 C 1010 316 1024 304 1042 304 C 1050 303 1057 303 1064 302 Z",
    tone: "index",
  },
  {
    d: "M 1068 326 C 1078 326 1086 332 1088 342 C 1090 351 1084 360 1076 364 C 1066 369 1056 368 1048 364 C 1040 359 1036 352 1038 344 C 1040 334 1048 328 1058 328 C 1062 327 1065 327 1068 326 Z",
    tone: "faint",
  },
];

const westernBench: Contour[] = [
  {
    d: "M 58 592 C 116 558 186 562 234 598 C 284 636 288 702 244 744 C 200 786 126 792 68 762 C 8 732 -12 664 22 620 C 32 608 44 600 58 592 Z",
    tone: "faint",
  },
  {
    d: "M 72 618 C 122 590 178 594 218 624 C 258 654 260 704 226 736 C 190 770 132 774 84 750 C 34 726 20 674 48 640 C 55 631 63 624 72 618 Z",
    tone: "low",
  },
  {
    d: "M 88 644 C 130 622 172 626 202 650 C 232 674 232 710 206 734 C 178 758 136 760 98 742 C 62 724 52 684 74 658 C 78 653 83 648 88 644 Z",
    tone: "index",
  },
  {
    d: "M 104 668 C 136 654 166 658 186 676 C 206 694 204 718 186 734 C 166 750 138 750 112 738 C 88 726 82 698 98 678 C 100 674 102 671 104 668 Z",
    tone: "low",
  },
  {
    d: "M 120 690 C 142 682 158 686 170 698 C 182 710 180 724 168 732 C 154 740 138 738 126 730 C 114 722 112 708 122 696 C 121 694 120 692 120 690 Z",
    tone: "faint",
  },
];

const northernSlope: Contour[] = [
  {
    d: "M 548 -78 C 632 -96 714 -62 752 4 C 790 70 766 142 704 178 C 642 214 560 202 508 156 C 456 110 452 30 494 -18 C 510 -38 528 -62 548 -78 Z",
    tone: "faint",
  },
  {
    d: "M 556 -48 C 626 -64 696 -36 728 20 C 760 76 740 132 690 160 C 638 190 572 178 528 140 C 484 102 482 38 518 -2 C 530 -18 542 -36 556 -48 Z",
    tone: "low",
  },
  {
    d: "M 566 -20 C 620 -32 676 -10 702 36 C 728 80 710 124 672 144 C 630 166 578 156 544 124 C 510 92 508 44 538 12 C 546 2 556 -12 566 -20 Z",
    tone: "index",
  },
  {
    d: "M 576 8 C 614 0 656 16 674 50 C 692 84 678 114 650 128 C 618 144 578 136 554 112 C 530 88 530 52 552 28 C 559 20 568 12 576 8 Z",
    tone: "faint",
  },
  {
    d: "M 586 34 C 610 30 634 40 644 62 C 654 82 644 100 626 108 C 606 116 584 110 570 96 C 556 82 558 62 572 48 C 577 43 581 38 586 34 Z",
    tone: "low",
  },
];

const saddle: Contour[] = [
  {
    d: "M 690 436 C 744 404 818 412 858 450 C 900 490 888 550 842 578 C 794 608 722 596 686 560 C 650 524 654 466 690 436 Z",
    tone: "faint",
  },
  {
    d: "M 706 460 C 750 436 810 442 840 474 C 870 506 860 548 824 568 C 786 590 730 582 702 554 C 674 526 678 482 706 460 Z",
    tone: "low",
  },
  {
    d: "M 724 484 C 756 466 798 472 820 496 C 842 520 834 548 808 562 C 780 576 740 570 720 550 C 700 530 704 498 724 484 Z",
    tone: "accent",
  },
  {
    d: "M 742 506 C 764 496 790 500 802 516 C 814 532 808 548 792 556 C 774 564 752 560 740 548 C 728 536 730 516 742 506 Z",
    tone: "faint",
  },
];

function renderContours(contours: Contour[], groupName: string) {
  return contours.map((contour, index) => (
    <path
      key={`${groupName}-${index}`}
      d={contour.d}
      className={`${styles.contour} ${
        contour.tone ? styles[contour.tone] : styles.low
      }`}
    />
  ));
}

export function TopographicLines({
  className = "",
  variant = "blue",
  strength = "subtle",
}: TopographicLinesProps) {
  return (
    <div
      className={`${styles.base} ${styles[variant]} ${styles[strength]} ${className}`}
      aria-hidden="true"
    >
      <svg
        className={styles.svg}
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <g>{renderContours(northernSlope, "north")}</g>
        <g>{renderContours(easternRidge, "east")}</g>
        <g>{renderContours(westernBench, "west")}</g>
        <g>{renderContours(saddle, "saddle")}</g>
      </svg>
    </div>
  );
}
