import type { SVGProps } from 'react';

// OpenCode mark, from the opencode.ai favicon (same glyph as Simple Icons
// "opencode"): an open square frame. Monochrome so it inherits the skill
// card's contrast tokens like the rest of the local icon set.
const OpencodeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    aria-hidden="true"
    {...props}
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M22 24H2V0h20zM17 4.8H7v14.4h10z"
    />
  </svg>
);

export default OpencodeIcon;
