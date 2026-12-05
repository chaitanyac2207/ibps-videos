import React from "react";
import { IBPSVideo1Root } from "./IBPSVideo1/IBPSVideo1";
import { IBPSVideo2Root } from "./IBPSVideo2/IBPSVideo2";
import { IBPSVideo3Root } from "./IBPSVideo3/IBPSVideo3";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <IBPSVideo1Root />
      <IBPSVideo2Root />
      <IBPSVideo3Root />
    </>
  );
};
