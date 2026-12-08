import type { SVGProps } from 'react';

// Pi (pi.dev) logomark, geometry from https://pi.dev/logo-auto.svg. The three
// brand colours collapse into one currentColor fill; the viewBox is cropped
// to the glyph bounds so it sits at the same optical size as its neighbours.
const PiIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="1em"
    height="1em"
    viewBox="165.29 165.29 469.43 469.43"
    aria-hidden="true"
    {...props}
  >
    <path
      fill="currentColor"
      d="M165.29 165.29H517.36V400H400V282.65H165.29Z"
    />
    <path
      fill="currentColor"
      d="M165.29 282.65H282.65V400H400V517.36H282.65V634.72H165.29Z"
    />
    <path fill="currentColor" d="M517.36 400H634.72V634.72H517.36Z" />
  </svg>
);

export default PiIcon;
