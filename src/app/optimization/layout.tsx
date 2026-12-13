import { Roboto } from "next/font/google";
// import localFont from "next/font/local";

const robotoFont = Roboto({
    subsets: ["latin"],
    weight: ["900"],
    style: "italic",
})

// const googleSansFont = localFont({
//   src: "../fonts/GoogleSans-Italic.ttf",
// });

export default function OptimizationLayout( {children} : {children:React.ReactNode;} ) {
  return (
    <div className={`${robotoFont.className} antialiased min-h-full flex flex-col`}>
      {/* navbar component */}
      {/* <NavbarComponent/> */}
      {children}
    </div>
  );
}