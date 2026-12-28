// Add 1.jpg, 2.jpg and 3.jpg (or PNG, JPEG, WebP) to src/assets/coding-camp.
const images = import.meta.glob<string>(
  "../assets/coding-camp/[123].{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?url" },
);

export const photos = [
  "aspect-[4/3] w-[min(70vw,20rem)] bg-[#edd7d0]",
  "aspect-[3/4] w-[min(60vw,12rem)] bg-[#dedfcf]",
  "aspect-[3/2] w-[min(70vw,20rem)] bg-[#eee0c8]",
].map((preview, index) => ({
  preview,
  alt: `Coding Camp — Machine Learning, photo ${index + 1}`,
  src: Object.entries(images).find(([path]) => path.includes(`/${index + 1}.`))?.[1],
}));
