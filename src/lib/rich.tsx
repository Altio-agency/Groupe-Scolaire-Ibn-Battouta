import type { ReactNode } from "react";

// Tag handlers for t.rich(): <em>keyword</em> is the saffron italic highlight, <b> is strong text.
export const rich = {
  em: (chunks: ReactNode) => <em>{chunks}</em>,
  b: (chunks: ReactNode) => <strong>{chunks}</strong>,
};
