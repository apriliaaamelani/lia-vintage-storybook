const images = import.meta.glob<string>("../assets/coding-camp/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", {
  eager: true,
  import: "default",
  query: "?url",
});
const album = Object.keys(images).sort().slice(0, 3);

export const photos = [
  "aspect-[4/3] w-[min(70vw,20rem)] bg-[#edd7d0]",
  "aspect-[3/4] w-[min(60vw,12rem)] bg-[#dedfcf]",
  "aspect-[3/2] w-[min(70vw,20rem)] bg-[#eee0c8]",
].map((preview, index) => ({
  preview,
  alt: `Coding Camp — Machine Learning, photo ${index + 1}`,
  src: images[album[index] ?? ""] ?? null,
}));
