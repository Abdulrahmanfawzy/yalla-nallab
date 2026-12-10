
import Image from "next/image";

import rectangleOne from "@/assets/Rectangle 17880.svg";
import rectangleTwo from "@/assets/Rectangle 17880 (1).svg";
import soccer from "@/assets/fluent-mdl2_soccer.svg";

export default function AuthBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Light shape */}
      <div className="absolute left-0 top-0 z-0 h-72 w-64">
        <Image
          src={rectangleTwo}
          alt=""
          fill
          className="object-contain object-top-left"
        />
      </div>

      {/* Dark shape */}
      <div className="absolute left-0 top-0 z-10 h-60 w-52">
        <Image
          src={rectangleOne}
          alt=""
          fill
          className="object-contain object-top-left"
        />
      </div>

      {/* Football */}
      <div className="absolute bottom-0 right-0 h-32 w-32">
        <Image
          src={soccer}
          alt=""
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
