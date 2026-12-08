import type { SVGProps } from 'react';

// oh-my-pi (omp) pi-mark, the exact glyph omp.sh renders in its header and
// cuts out of its favicon: a chunky Pi whose legs are deliberately uneven.
// The viewBox is squared up around the glyph bounds (10,14)-(55,56) so it
// sits at the same optical size as the other skill icons.
const OhMyPiIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="1em"
    height="1em"
    viewBox="8 10.5 49 49"
    aria-hidden="true"
    {...props}
  >
    <path fill="currentColor" d="M10 14h45v9h-9v33h-9V23h-9v22h-9V23h-9z" />
  </svg>
);

export default OhMyPiIcon;
