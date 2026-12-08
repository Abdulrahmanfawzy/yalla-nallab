import Image from "next/image";

import soccerLime from "@/assets/fluent-mdl2_soccer.svg";
import soccerGreen from "@/assets/fluent-mdl2_soccer (1).svg";

export default function SuperAdminBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Left Shape */}
      <svg
        viewBox="0 0 500 850"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 h-full w-[43%]"
        aria-hidden="true"
      >
        <path
          d="M380 0
          C300 45 285 120 300 210
          C320 310 280 360 190 395
          C110 425 40 445 0 490
          C75 515 135 505 205 495
          C290 480 350 510 380 590
          C415 690 440 790 475 850
          L0 850 L0 0 Z"
          fill="#24332e"
        />
      </svg>

      {/* Top Center */}
      <Image
        src={soccerLime}
        alt=""
        width={130}
        height={130}
        className="absolute -top-10 left-[46%]"
      />

      {/* Top Right */}
      <Image
        src={soccerGreen}
        alt=""
        width={130}
        height={130}
        className="absolute -right-8 -top-10"
      />

      {/* Bottom Left */}
      <Image
        src={soccerGreen}
        alt=""
        width={130}
        height={130}
        className="absolute -bottom-12 left-[47%]"
      />

      {/* Bottom Right */}
      <Image
        src={soccerLime}
        alt=""
        width={130}
        height={130}
        className="absolute -bottom-5 -right-8"
      />
    </div>
  );
}