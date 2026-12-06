"use client";

import { createContext, useContext } from "react";

// Which pages of the current language are published, so links never lead to a French
// page that has not been signed off yet. null means "all of them" (English).
const VisibilityContext = createContext(null);

export function LocaleVisibilityProvider({ visible, children }) {
  return <VisibilityContext.Provider value={visible}>{children}</VisibilityContext.Provider>;
}

export function useLocaleVisibility() {
  return useContext(VisibilityContext);
}
