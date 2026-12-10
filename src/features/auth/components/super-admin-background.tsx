
import Image from "next/image";

import soccerGreen from "@/assets/fluent-mdl2_soccer.svg";
import soccerLime from "@/assets/fluent-mdl2_soccer (1).svg";
import darkTop from "@/assets/RectangleDark 17880 (2).svg";
import darkB from "@/assets/Rectangle 17881.svg";

export default function SuperAdminBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      {/* الموجة العلوية */}
      <Image
        src={darkTop}
        alt=""
        width={595}
        height={658}
        className="absolute -left-20.25 -top-16.23 h-[658.4px] w-[594.8px] max-w-none"
      />

      {/* الموجة السفلية */}
      <Image
        src={darkB}
        alt=""
        width={923}
        height={779}
        className="absolute -bottom-20.25 -left-20.25 h-[778.9px] w-[923.2px] max-w-none"
      />

      {/* الكرة العلوية */}
      <Image
        src={soccerLime}
        alt=""
        width={162}
        height={162}
        className="absolute -top-20.25 left-[calc(41.67%+60px)] size-40.5 max-w-none"
      />

      {/* الكرة العلوية اليمنى */}
      <Image
        src={soccerGreen}
        alt=""
        width={162}
        height={162}
        className="absolute -right-8 -top-10 size-40.5 max-w-none"
      />

      {/* الكرة السفلية */}
      <Image
        src={soccerGreen}
        alt=""
        width={162}
        height={162}
        className="absolute -bottom-20.25 left-[calc(41.67%+80px)] size-40.5 max-w-none"
      />

      {/* الكرة السفلية اليمنى */}
      <Image
        src={soccerLime}
        alt=""
        width={162}
        height={162}
        className="absolute -bottom-9.75 -right-8 size-40.5 max-w-none"
      />
    </div>
  );
}
