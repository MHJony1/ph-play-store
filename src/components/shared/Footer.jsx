// import logoImage from '../../assets/logo.png';

// const XIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//   </svg>
// );

// const LinkedinIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//   </svg>
// );

// const FacebookIcon = () => (
//   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//   </svg>
// );

// const socialLinks = [
//   { icon: <XIcon />,        href: 'https://x.com',        label: 'X' },
//   { icon: <LinkedinIcon />, href: 'https://linkedin.com', label: 'LinkedIn' },
//   { icon: <FacebookIcon />, href: 'https://facebook.com', label: 'Facebook' },
// ];

// export default function Footer() {
//   return (
//     <footer style={{ background: '#0a1628' }} className="w-full">
//       <div className="max-w-340 mx-auto px-6 pt-6 pb-4">

//         {/* Top row */}
//         <div className="flex items-start justify-between pb-5 border-b border-white/10">

//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <img
//               src={logoImage}
//               alt="Hero.io logo"
//               className="h-7 w-auto object-contain"
//             />
//             <span className="text-white font-medium text-md tracking-wide">
//               HERO.IO
//             </span>
//           </div>

//           {/* Social links */}
//           <div className="flex flex-col items-end gap-3">
//             <span className="text-white text-sm font-medium">Social Links</span>
//             <div className="flex items-center gap-2">
//               {socialLinks.map(({ icon, href, label }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label={label}
//                   className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors no-underline"
//                 >
//                   {icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//         </div>

//         {/* Bottom row */}
//         <div className="pt-4 flex items-center justify-center">
//           <p className="text-white/50 text-sm">
//             Copyright &copy; 2025 - All right reserved
//           </p>
//         </div>

//       </div>
//     </footer>
//   );
// }





// import logoImage from '../../assets/logo.png';

// const XIcon = () => (
//   <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//   </svg>
// );

// const LinkedinIcon = () => (
//   <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//   </svg>
// );

// const FacebookIcon = () => (
//   <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//   </svg>
// );

// const socialLinks = [
//   { icon: <XIcon />, href: 'https://x.com', label: 'X' },
//   { icon: <LinkedinIcon />, href: 'https://linkedin.com', label: 'LinkedIn' },
//   { icon: <FacebookIcon />, href: 'https://facebook.com', label: 'Facebook' },
// ];

// const productLinks = ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Documentation'];
// const companyLinks = ['About us', 'Careers', 'Blog', 'Contact'];

// function ColTitle({ children }) {
//   return (
//     <div className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.13em] uppercase text-blue-400 mb-5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md">
//       {children}
//     </div>
//   );
// }

// export default function Footer() {
//   return (
//     <footer className="w-full bg-[#07101f]">
//       <div className="max-w-340 mx-auto px-8 pt-11 pb-6">

//         {/* 4-column grid */}
//         <div className="grid grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-6 pb-9 border-b border-white/[0.08]">

//           {/* Col 1 — Brand */}
//           <div>
//             <div className="flex items-center gap-2.5">
//               <img
//                 src={logoImage}
//                 alt="Hero.io logo"
//                 className="h-8 w-auto object-contain"
//               />
//               <span className="text-base font-semibold text-white tracking-[0.07em]">
//                 HERO.IO
//               </span>
//             </div>

//             <div className="w-7 h-0.5 bg-blue-500/40 rounded-full mt-4 mb-4" />

//             <p className="text-sm text-white/40 leading-[1.75] max-w-[210px] mb-5">
//               Empowering your workflow with intelligent tools built for the modern era.
//             </p>

//             <div className="flex items-center gap-2">
//               {socialLinks.map(({ icon, href, label }) => (
//                 <a
//                   key={label}
//                   href={href}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label={label}
//                   className="w-[34px] h-[34px] rounded-full border border-white/10 flex items-center justify-center text-white/50 no-underline transition-all hover:bg-white/10 hover:text-white hover:border-white/25"
//                 >
//                   {icon}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Col 2 — Product */}
//           <div>
//             <ColTitle>Product</ColTitle>
//             <ul className="list-none p-0 m-0 flex flex-col gap-3">
//               {productLinks.map(link => (
//                 <li key={link}>
//                   <a
//                     href="#"
//                     className="flex items-center gap-2 text-[15px] text-white/60 no-underline transition-colors hover:text-white"
//                   >
//                     <span className="w-1 h-1 rounded-full bg-blue-500/55 shrink-0" />
//                     {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Col 3 — Company */}
//           <div>
//             <ColTitle>Company</ColTitle>
//             <ul className="list-none p-0 m-0 flex flex-col gap-3">
//               {companyLinks.map(link => (
//                 <li key={link}>
//                   <a
//                     href="#"
//                     className="flex items-center gap-2 text-[15px] text-white/60 no-underline transition-colors hover:text-white"
//                   >
//                     <span className="w-1 h-1 rounded-full bg-blue-500/55 shrink-0" />
//                     {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Col 4 — Stay Updated */}
//           <div>
//             <ColTitle>Stay updated</ColTitle>
//             <p className="text-[13.5px] text-white/38 leading-[1.7] mb-4">
//               Get the latest updates, articles and resources delivered straight to your inbox.
//             </p>
//             <div className="flex flex-col gap-2">
//               <input
//                 type="email"
//                 placeholder="your@email.com"
//                 className="bg-white/5 border border-white/10 rounded-lg px-3 text-[13.5px] text-white h-[38px] outline-none w-full placeholder:text-white/22 focus:border-blue-500/40 transition-colors"
//               />
//               <button className="bg-blue-500/15 border border-blue-500/30 rounded-lg text-blue-400 text-[13px] font-medium h-[38px] w-full cursor-pointer hover:bg-blue-500/25 transition-colors tracking-wide">
//                 Subscribe
//               </button>
//             </div>
//           </div>

//         </div>

//         {/* Bottom bar */}
//         <div className="pt-5 flex items-center justify-between flex-wrap gap-2.5">
//           <span className="text-[12.5px] text-white/20">
//             &copy; 2025 Hero.io &mdash; All rights reserved
//           </span>

//           <span className="flex items-center gap-1.5 text-[12px] text-green-400/65">
//             <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
//             All systems normal
//           </span>

//           <div className="flex gap-4">
//             {['Privacy', 'Terms', 'Cookies'].map(item => (
//               <a
//                 key={item}
//                 href="#"
//                 className="text-[12.5px] text-white/22 no-underline transition-colors hover:text-white/50"
//               >
//                 {item}
//               </a>
//             ))}
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// }





import logoImage from '../../assets/logo.png';

const XIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const socialLinks = [
  { icon: <XIcon />, href: 'https://x.com', label: 'X' },
  { icon: <LinkedinIcon />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FacebookIcon />, href: 'https://facebook.com', label: 'Facebook' },
];

const productLinks = ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Documentation'];
const companyLinks = ['About us', 'Careers', 'Blog', 'Contact'];

function ColTitle({ children }) {
  return (
    <div className="inline-flex items-center text-[11px] font-medium tracking-[0.13em] uppercase text-blue-400 mb-5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md">
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#07101f]">
      <div className="max-w-340 mx-auto px-6 pt-11 pb-6">

        {/* Grid: 1 col mobile → 2 col tablet → 4 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-8 lg:gap-6 pb-9 border-b border-white/[0.08]">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1 pb-6 sm:pb-0 border-b border-white/[0.07] sm:border-none">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={logoImage}
                alt="Hero.io logo"
                className="h-8 w-auto object-contain"
              />
              <span className="text-base font-semibold text-white tracking-[0.07em]">
                HERO.IO
              </span>
            </div>

            <div className="w-7 h-0.5 bg-blue-500/40 rounded-full mb-4" />

            <p className="text-sm text-white/40 leading-[1.75] max-w-[280px] lg:max-w-[210px] mb-5">
              Empowering your workflow with intelligent tools built for the modern era.
            </p>

            <div className="flex items-center gap-2">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-[34px] h-[34px] rounded-full border border-white/10 flex items-center justify-center text-white/50 no-underline transition-all hover:bg-white/10 hover:text-white hover:border-white/25"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Product */}
          <div>
            <ColTitle>Product</ColTitle>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {productLinks.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-[14.5px] text-white/60 no-underline transition-colors hover:text-white"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500/55 shrink-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <ColTitle>Company</ColTitle>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {companyLinks.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-[14.5px] text-white/60 no-underline transition-colors hover:text-white"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-500/55 shrink-0" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Stay Updated */}
          <div>
            <ColTitle>Stay updated</ColTitle>
            <p className="text-[13px] text-white/36 leading-[1.7] mb-4">
              Get the latest updates, articles and resources delivered straight to your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-white/5 border border-white/10 rounded-lg px-3 text-[13px] text-white h-[38px] outline-none w-full placeholder:text-white/20 focus:border-blue-500/40 transition-colors"
              />
              <button className="bg-blue-500/15 border border-blue-500/30 rounded-lg text-blue-400 text-[13px] font-medium h-[38px] w-full cursor-pointer hover:bg-blue-500/25 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-2">
          <span className="text-[12px] text-white/20 order-3 sm:order-1">
            &copy; 2025 Hero.io &mdash; All rights reserved
          </span>

          <span className="flex items-center gap-1.5 text-[11.5px] text-green-400/65 order-1 sm:order-2">
            <span className="w-[5px] h-[5px] rounded-full bg-green-400 shrink-0" />
            All systems normal
          </span>

          <div className="flex gap-4 order-2 sm:order-3">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a
                key={item}
                href="#"
                className="text-[12px] text-white/22 no-underline transition-colors hover:text-white/50"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}