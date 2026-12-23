import React from "react";
import { IBPSVideo1Root } from "./IBPSVideo1/IBPSVideo1";
import { IBPSVideo2Root } from "./IBPSVideo2/IBPSVideo2";
import { IBPSVideo2VisualRoot } from "./IBPSVideo2Visual/IBPSVideo2Visual";
import { IBPSVideo3Root } from "./IBPSVideo3/IBPSVideo3";
import { IBPSVideo3VisualRoot } from "./IBPSVideo3Visual/IBPSVideo3Visual";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <IBPSVideo1Root />
      <IBPSVideo2Root />
      <IBPSVideo2VisualRoot />
      <IBPSVideo3Root />
      <IBPSVideo3VisualRoot />
    </>
  );
};
