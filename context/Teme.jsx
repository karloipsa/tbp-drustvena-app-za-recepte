"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import React from "react";

const TemePonudnik = ({ children, ...props }) => {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
};

export default TemePonudnik;
