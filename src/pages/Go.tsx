import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

/** sscsvitc.in/<key> forwards to these. Keep in step with SHORT_LINKS in Contact.tsx. */
export const REDIRECTS: Record<string, string> = {
  instagram: 'https://www.instagram.com/sscs.vitc/',
  linkedin: 'https://www.linkedin.com/company/ieee-sscs-vitc/',
  whatsapp: 'https://chat.whatsapp.com/Em8uoQtYNPcFTsg3w0dVdo?s=qt&p=a&ilr=1',
  hacknorth: 'https://hacknorth.sscsvitc.in/',
  join: 'https://www.ieee.org/membership/join/index.html',
  email: 'mailto:ieee.sscs.vitchennai@gmail.com',
};

/** Client-side redirect: the site is a static SPA, so there is no server to send a 301. */
const Go = () => {
  const key = useLocation().pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const to = REDIRECTS[key];
  useEffect(() => { if (to) window.location.replace(to); }, [to]);
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 text-center text-muted-foreground">
      {to ? <p>Taking you to <a className="text-primary underline" href={to}>{to}</a>…</p> : <Link to="/contact" className="text-primary underline">Contact</Link>}
    </div>
  );
};

export default Go;
