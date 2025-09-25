"use client";

import { CopilotKit } from "@copilotkit/react-core";
import "@copilotkit/react-ui/styles.css";
import React from "react";

type Props = {
  children: React.ReactNode;
};

export default function CopilotProvider({ children }: Props) {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit"
      publicLicenseKey={process.env.NEXT_PUBLIC_CPK_PUBLIC_LICENSE_KEY}
      showDevConsole={process.env.NODE_ENV !== "production"}
    >
      {children}
    </CopilotKit>
  );
}


