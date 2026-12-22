// 4.jpg and 6.jpg are identical to 3.jpg and 5.jpg, respectively.
const images = import.meta.glob([
  "../assets/images/siya/*.jpg",
  "!../assets/images/siya/{4,6}.jpg",
], {
  eager: true,
  query: "?url",
  import: "default",
});

export const siyaImages = Object.entries(images)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, image]) => image);
