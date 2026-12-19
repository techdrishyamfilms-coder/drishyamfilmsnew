import FilmTrailerSection from "../../sections/FilmTrailerSection";
import FilmWatchSection from "../../sections/FilmWatchSection";
import FilmGallery from "../../sections/FilmGallery";
import masaanFeatureStill from "../../assets/images/masaan-our-stories.jpg";
import masaanPoster from "../../assets/images/masaan-poster.jpg";
import dhanakPoster from "../../assets/images/dhanak-poster.jpg";
import newtonPoster from "../../assets/images/newton-poster.png";
import siyaPoster from "../../assets/images/siya-poster.jpg";
import loveHostelPoster from "../../assets/images/movieposter/Love-Hostel.jpg";
import loveHostelFeatureVideo from "../../assets/LOVE-HOSTEL/lovehostal-web.mp4";
import rukhFeatureVideo from "../../assets/RUKH/Rukh-web.mp4";
import xPastFeatureVideo from "../../assets/X-PAST-IS-PRESENT/X-Past-Is-Present.mp4";
import trystFeatureVideo from "../../assets/TRYST-WITH-DESTINY/TWD.mp4";
import waitingFeatureVideo from "../../assets/WAITING/Waiting.mp4";
import loveHostelBanner from "../../assets/film-banners/love-hostel-banner.jpg";
import rukhBanner from "../../assets/film-banners/rukh-banner.jpg";
import xPastBanner from "../../assets/film-banners/x-past-is-present-banner.jpg";
import trystBanner from "../../assets/film-banners/tryst-with-destiny-banner.jpg";
import xPastIsPresentPoster from "../../assets/images/movieposter/X-Past-Is-Present.jpg";
import rukhPoster from "../../assets/images/movieposter/rukh.jfif";
import trystWithDestinyPoster from "../../assets/images/movieposter/Tryst-with-Destiny.jpg";
import waitingPoster from "../../assets/images/movieposter/Waiting.jpg";
import { featuredFilmDetails } from "./featuredFilmDetails";
import waitingGeneratedBanner from "../../assets/film-banners/waiting-banner.png";
import siyaFeatureStill from "../../assets/images/siya/3.jpg";
import { siyaImages } from "../../data/siyaImages";
import { filmography } from "../../data/archiveData";
import masaanFeatureVideo from "../../assets/videos/Masaan_1.mp4";
import dhanakFeatureVideo from "../../assets/videos/Dhanak_1.mp4";
import newtonFeatureVideo from "../../assets/videos/Newton_4.mp4";
import siyaFeatureVideo from "../../assets/videos/Siya_1.mp4";
import zee5Logo from "../../assets/logo/zee5-logo.svg";
import siyaLandscapePoster from "../../assets/SIYA/siya-poster.jpeg";
import dhanakLandscapePoster from "../../assets/DHANAK/dhanak-movie-poster.webp";
import newtonLandscapeStill from "../../assets/NEWTON/l.jpg";
import siyaSliderVideo from "../../assets/slider/siya.mp4";
import newtonSliderVideo from "../../assets/slider/newton.mp4";

const films = {
  masaan: {
    title: "Masaan",
    watchHeading: <>A little poetry. <em>A changing India...</em></>,
    year: "2015",
    language: "Hindi",
    genre: "Romance · Drama",
    tagline: "A celebration of life, death and everything in between.",
    director: "Neeraj Ghaywan",
    storyHeading: <>In the city of Banaras<br /><em>where life meets Death</em></>,
    story: "Deepak falls in love with a girl from another caste, while Devi tries to rebuild her life after a private encounter ends in tragedy. Both harbour dreams of leaving Banaras.",
    credits: [
      ["Directed by", "Neeraj Ghaywan"],
      ["Written by", "Varun Grover"],
      ["Producers", "Manish Mundra, Melita Toscan du Plantier, Marie-Jeanne Pascal, Guneet Monga, Shaan Vyas, Vikas Bahl, Vikramaditya Motwane & Anurag Kashyap"],
      ["Starring", "Richa Chadha, Vicky Kaushal, Shweta Tripathi, Sanjay Mishra, Pankaj Tripathi, Bhagwan Tiwari & Nikhil Sahni"],
      ["Genre", "Romance · Drama"],
      ["Runtime · Language", "109 min · Hindi"],
      ["Release", "24 July 2015"],
      ["Cannes premiere", "Un Certain Regard · 19 May 2015"],
      ["Cannes awards", "FIPRESCI Prize · Prix de l’Avenir"],
    ],
    featureStill: masaanFeatureStill,
    trailerPoster: masaanFeatureStill,
    poster: masaanPoster,
    video: masaanFeatureVideo,
    trailerId: "SKJfBo3xMW0",
    trailerDescription: "A first look at Neeraj Ghaywan's debut feature, released in July 2015",
    synopsis: "In Masaan, a generation falls in love over Facebook and discovers romance through Hindi poetry. Dushyant Kumar's verse finds new life in a song by Indian Ocean and Varun Grover. Neeraj Ghaywan's debut went on to win two prizes at Cannes and a National Film Award.",
    scenes: [
      { title: "Shweta and Vicky in the boat (day)", time: "49:00–50:44", platform: "JioHotstar" },
      { title: "Shweta and Vicky in the boat (night)", time: "58:42–1:00:20", platform: "JioHotstar" },
      { title: "Vicky’s emotional scene at the ghat", time: "1:01:30–1:04:35", platform: "JioHotstar" },
    ],
    gallery: [
      { poster: masaanFeatureStill, alt: "A scene from Masaan featuring its lead characters" },
      { poster: masaanPoster, alt: "Masaan film poster" },
    ],
  },
  dhanak: {
    title: "Dhanak",
    watchHeading: <>It began with <em>a photograph.</em></>,
    year: "2016",
    language: "Hindi",
    genre: "Drama",
    tagline: "What if no one told you it was impossible?",
    director: "Nagesh Kukunoor",
    storyHeading: <>In search<br /><em>of a superstar.</em></>,
    story: "Ten-year-old Pari has promised her blind brother Chotu that he will see before his ninth birthday. Convinced that Shah Rukh Khan can help, the siblings set off across Rajasthan.",
    credits: [
      ["Directed & written by", "Nagesh Kukunoor"],
      ["Producers", "Manish Mundra, Nagesh Kukunoor & Elahe Hiptoola"],
      ["Starring", "Hetal Gada, Krrish Chhabria, Vipin Sharma & Gulfam Khan"],
      ["Genre", "Drama"],
      ["Special appearance", "Shah Rukh Khan"],
      ["Runtime · Language", "106 min · Hindi"],
      ["Release", "17 June 2016"],
      ["Berlinale premiere", "Generation Kplus · 8 February 2015"],
      ["Awards", "Crystal Bear – Grand Prix · National Film Award for Best Children’s Film"],
    ],
    featureStill: dhanakPoster,
    trailerPoster: dhanakLandscapePoster,
    poster: dhanakPoster,
    video: dhanakFeatureVideo,
    trailerId: "7uSpaly_8JQ",
    trailerDescription: "The original theatrical trailer from 2016.",
    synopsis: "An idea for an advertisement that never got made stayed with Nagesh Kukunoor. Years later, a photograph of two siblings walking across a desert brought the story to life. Dhanak went on to win the Grand Prix in Berlin's children's cinema section in 2015.",
    scenes: [
      { title: "The children walk through the desert", time: "26:36–27:05", platform: "YouTube" },
      { title: "The children board a colourful truck", time: "38:05–39:00", platform: "YouTube" },
      { title: "The children in colourful clothes", time: "40:48–42:18", platform: "YouTube" },
    ],
    gallery: [{ poster: dhanakPoster, alt: "Dhanak film poster" }],
  },
  newton: {
    title: "Newton",
    watchHeading: <>When the director <em>couldn't say cut.</em></>,
    year: "2017",
    language: "Hindi",
    genre: "Comedy · Drama",
    tagline: "What does democracy mean when no one is watching?",
    director: "Amit V. Masurkar",
    storyHeading: <>One election. <em>76 voters.</em></>,
    story: "Sent to a remote polling booth in the forests of Chhattisgarh, a young government clerk is determined to conduct a fair election. His insistence on following the rules puts him at odds with a security officer who sees things very differently.",
    credits: [
      ["Directed by", "Amit V. Masurkar"],
      ["Written by", "Amit V. Masurkar & Mayank Tewari"],
      ["Production & producers", "Drishyam Films, Colour Yellow Productions & Eros International · Manish Mundra, Aanand L. Rai, Raghav Gupta, Shiladitya Bora & Ganesh Shetty"],
      ["Starring", "Rajkummar Rao, Pankaj Tripathi, Anjali Patil, Raghubir Yadav & Sanjay Mishra"],
      ["Genre", "Comedy · Drama"],
      ["Cinematography · Editing", "Swapnil S. Sonawane · Shweta Venkat Mathew"],
      ["Music", "Benedict Taylor, Naren Chandavarkar & Rachita Arora · song by Amit Trivedi"],
      ["Runtime · Language", "106 min · Hindi"],
      ["Release", "22 September 2017"],
      ["Berlinale premiere", "Forum · 10 February 2017"],
      ["Recognition", "India’s official 2018 Oscar submission · National Film Award for Best Hindi Film · CICAE Art Cinema Award"],
    ],
    featureStill: newtonPoster,
    trailerPoster: newtonLandscapeStill,
    poster: newtonPoster,
    video: newtonFeatureVideo,
    trailerVideo: newtonSliderVideo,
    trailerId: "yU6zMPFd4UU",
    trailerDescription: "The original theatrical trailer from 2017.",
    synopsis: "During an unscripted scene about elections, one participant spoke so candidly that the crew was moved to tears. Newton went on to win the Art Cinema Award at Berlin and became India's official entry for the 2018 Oscars.",
    scenes: [
      { title: "Newton and forest officials walk to the polling booth", time: "28:00–42:00", platform: "Prime Video" },
      { title: "Newton and Aatma Singh in conversation", time: "48:00–51:17", platform: "Prime Video" },
      { title: "Polling the voters", time: "1:05:48–1:06:47 · 1:08:37–1:08:59 · 1:25:18–1:25:36", platform: "Prime Video" },
    ],
    gallery: [{ poster: newtonPoster, alt: "Newton film poster" }],
  },
  siya: {
    title: "Siya",
    watchHeading: <>The story <em>Manish wanted to tell.</em></>,
    year: "2022",
    language: "Hindi",
    genre: "Crime · Drama",
    tagline: "What does justice mean when power decides who is heard?",
    presenter: "Drishyam Films Presents",
    director: "Manish Mundra",
    storyHeading: <>Her fight for <em>justice.</em></>,
    story: "In a small village in Uttar Pradesh, seventeen-year-old Siya refuses to stay silent after being sexually assaulted. With the help of a lawyer, she takes on men whose political influence threatens her family's safety and her chances of finding justice.",
    credits: [
      ["Directed by", "Manish Mundra · directorial debut"],
      ["Written by", "Manish Mundra, Haider Rizvi & Samah · dialogues by Rashmi Somvanshi"],
      ["Producers", "Raghav Gupta · Drishyam Films & Panorama Studios"],
      ["Starring", "Pooja Pandey, Vineet Kumar Singh, Rohit Pathak, Aruna Soni, Dev Chauhan & Purnima Sharma"],
      ["Genre", "Crime · Drama"],
      ["Also featuring", "Ambrish Kumar Saxena, Rudra Chaudhary & Rohit Pathak"],
      ["Cinematography", "Rafey Mehmood & Subhransu Das"],
      ["Editing", "Manendra Singh Lodhi"],
      ["Music", "Songs by Rajarshi Sanyal · score by Neel Adhikari"],
      ["Runtime · Language", "Approx. 110 min · Hindi"],
      ["Release", "16 September 2022"],
      ["Festival selections", "IFFI · New York Indian Film Festival · UK Asian Film Festival · Ottawa Indian Film Festival · Chicago South Asian Film Festival · Indian Film Festival of Melbourne"],
    ],
    featureStill: siyaFeatureStill,
    trailerPoster: siyaLandscapePoster,
    poster: siyaPoster,
    video: siyaFeatureVideo,
    trailerVideo: siyaSliderVideo,
    trailerId: "fYhbW4I-Lwc",
    trailerDescription: "A first look at Manish Mundra's directorial debut.",
    synopsis: "The first draft of Siya devoted nearly 35 pages to the assault itself. Manish Mundra wanted to tell a different story: what happens to a young woman and her family when she decides to fight for justice. He took to writing the film himself. Siya earned him the Best Debut Director award at the 2023 UK Asian Film Festival.",
    scenes: [
      { title: "Siya helps her brother ride a bicycle", time: "52:15–52:55", platform: "Zee Cinema" },
      { title: "Siya and Vineet on the terrace", time: "59:30–59:56", platform: "Zee Cinema" },
      { title: "Siya and Vineet at the house fire", time: "1:34:00–1:34:35", platform: "Zee Cinema" },
    ],
    gallery: siyaImages.map((image, index) => ({
      poster: image,
      alt: `A film still from Siya, frame ${index + 1}`,
    })),
  },
};

const demoArtwork = {
  "love-hostel": loveHostelPoster,
  "x-past-is-present": xPastIsPresentPoster,
  rukh: rukhPoster,
  "tryst-with-destiny": trystWithDestinyPoster,
  waiting: waitingPoster,
};
const demoGenres = {
  "love-hostel": "Crime thriller",
  "x-past-is-present": "Anthology · Romance · Drama",
  rukh: "Drama · Mystery",
  "tryst-with-destiny": "Drama · Anthology",
  waiting: "Drama",
};
const demoTrailerIds = {
  "love-hostel": "1l29Ge_VeWo",
  "x-past-is-present": "NT3GlzxnwII",
  rukh: "lYSULtdWY6c",
  "tryst-with-destiny": "-tlz2uxxA38",
  waiting: "fhnbNJacdAQ",
};
const demoFeatureVideos = {
  "love-hostel": loveHostelFeatureVideo,
  rukh: rukhFeatureVideo,
  "x-past-is-present": xPastFeatureVideo,
  "tryst-with-destiny": trystFeatureVideo,
  waiting: waitingFeatureVideo,
};
const demoFeatureStills = {
  "love-hostel": loveHostelBanner,
  rukh: rukhBanner,
  "x-past-is-present": xPastBanner,
  "tryst-with-destiny": trystBanner,
  waiting: waitingGeneratedBanner,
};
const sectionFourStories = {
  rukh: {
    heading: <>Before it <em>became a film.</em></>,
    synopsis: "In 2015, Manish Mundra discovered Atanu Mukherjee's screenplay at the first Drishyam’s Sundance Institute Screenwriters Lab in Goa. Interestingly, in its earliest version, Dhruv's father had disappeared rather than died. Over the next two years, the story evolved into Rukh, with Manoj Bajpayee and a young Adarsh Gourav playing father and son.",
  },
  "tryst-with-destiny": {
    heading: <>A homecoming <em>that had to wait.</em></>,
    synopsis: "As an engineering student in New York, Prashant Nair often watched films at Manhattan's Village East Cinema. Years later, his own film was scheduled to premiere there at Tribeca. The pandemic interrupted that homecoming, but Tryst with Destiny went on to win Best Screenplay in the festival's international competition in 2020.",
  },
  waiting: {
    heading: <>An email <em>worth keeping.</em></>,
    synopsis: "When Anu Menon sent the screenplay of Waiting to Naseeruddin Shah, she hoped he would like it but wasn't sure he would agree to do the film. He said yes. For Anu, that email remains one of her most prized possessions.",
  },
  "x-past-is-present": {
    heading: <>Eleven filmmakers. <em>One film.</em></>,
    synopsis: "When Sudhish Kamath proposed the unconventional idea of eleven directors telling a single story, Drishyam Films backed the experiment within fifteen days. The film went on to open the South Asian International Film Festival in New York in 2014.",
  },
  "love-hostel": {
    heading: <>A story <em>closer to reality.</em></>,
    synopsis: "Love Hostel grew out of a screenplay loosely inspired by a documentary about safe houses for runaway couples. While developing the film, Shanker Raman came across an online video of a real couple pleading for acceptance. Their story moved him to create the film's opening sequence.",
  },
};
const customFilmDetails = {
  rukh: {
    tagline: "How well do we really know our parents?",
    genre: "Drama · Thriller",
    storyHeading: <>An accident. <em>Or something more?</em></>,
    story: "After his father's sudden death in a car accident, eighteen-year-old Dhruv returns home from boarding school. Unconvinced by what he is told, he begins looking for answers, uncovering secrets about his father and the family he thought he knew.",
    starring: "Manoj Bajpayee, Adarsh Gourav, Smita Tambe, Kumud Mishra & Ahsaas Channa",
    trailerDescription: "A first look at Atanu Mukherjee's debut feature.",
    galleryDescription: "Film stills and photographs from the making of Rukh.",
  },
  "tryst-with-destiny": {
    year: "2021",
    genre: "Anthology · Drama",
    tagline: "What happened to the promise of Independence?",
    storyHeading: <>One country. <em>Different destinies.</em></>,
    story: "A wealthy industrialist, a corrupt policeman, a couple fighting caste prejudice and a man seeking revenge against a tiger. Four stories from contemporary India explore how differently people experience freedom in the country they call home.",
    starring: "Jaideep Ahlawat, Vineet Kumar Singh, Palomi Ghosh, Kani Kusruti, Ashish Vidyarthi, Amit Sial, Ishwak Singh, Lilette Dubey, Victor Banerjee, Geetanjali Thapa & Suhasini Maniratnam",
    release: "5 November 2021 | SonyLIV",
    trailerDescription: "The official trailer of Prashant Nair's award-winning anthology.",
    galleryDescription: "Film stills and photographs from behind the camera.",
  },
  waiting: {
    year: "2016",
    language: "Hindi · English",
    genre: "Drama",
    tagline: "When does holding on become letting go?",
    storyHeading: <>An unlikely <em>friendship.</em></>,
    story: "A retired professor and a young newlywed meet at a hospital in Kochi, where both their spouses lie in a coma. Despite their differences in age and temperament, Shiv and Tara find companionship, comfort and even laughter in each other's company.",
    starring: "Naseeruddin Shah, Kalki Koechlin, Rajat Kapoor, Suhasini Maniratnam & Arjun Mathur",
    release: "27 May 2016",
    trailerDescription: "The original theatrical trailer from 2016.",
    galleryDescription: "Film stills and photographs from the making of Waiting.",
  },
  "love-hostel": {
    year: "2022",
    genre: "Romance · Thriller",
    tagline: "What if choosing someone means choosing against everyone?",
    storyHeading: <>Falling in love was <em>the easy part.</em></>,
    story: "Jyoti and Ahmed secretly marry against their families' wishes and seek refuge in a government-run safe house in Haryana. Their hopes of a life together are threatened when a ruthless mercenary is sent to hunt them down.",
    starring: "Vikrant Massey, Sanya Malhotra, Bobby Deol, Raj Arjun, Swaroopa Ghosh & Akshay Oberoi",
    release: "25 February 2022 | ZEE5",
    trailerDescription: "The official trailer of Shanker Raman's Love Hostel.",
    galleryDescription: "Film stills and photographs from the making of Love Hostel.",
  },
  "x-past-is-present": {
    title: "X: Past Is Present",
    year: "2015",
    language: "Hindi · English · Tamil",
    genre: "Thriller",
    tagline: "11 filmmakers. 11 perspectives. 1 crazy night.",
    director: "Abhinav Shiv Tiwari, Anu Menon, Hemant Gaba, Nalan Kumarasamy, Pratim D. Gupta, Q (Qaushiq Mukherjee), Raja Sen, Rajshree Ojha, Sandeep Mohan, Sudhish Kamath & Suparn Verma",
    storyHeading: <>A stranger who feels <em>strangely familiar.</em></>,
    story: "At a film festival party, a filmmaker meets a mysterious young woman who reminds him of every woman he has ever loved. As the night progresses, memories of his past relationships begin to blur with the present.",
    starring: "Rajat Kapoor, Anshuman Jha, Aditi Chengappa, Radhika Apte, Huma Qureshi, Swara Bhasker, Bidita Bag, Pia Bajpiee, Neha Mahajan, Parno Mittra, Pooja Ruparel, Richa Shukla, Gabriella Schmidt & Rituparna Sen",
    release: "20 November 2015",
    trailerDescription: "A first look at an unusual experiment in collaborative filmmaking.",
    galleryDescription: "Film stills and photographs from the making of the film.",
  },
};
const watchPlatforms = {
  masaan: { name: "JioHotstar", logo: "https://cdn.jiostar.com/jiostar/wp-content/uploads/2025/07/JioHot-Star-1.png", href: "https://www.hotstar.com/in" },
  dhanak: { name: "YouTube", logo: "https://cdn.simpleicons.org/youtube/FF0033" },
  siya: { name: "Zee Cinema", logo: "https://upload.wikimedia.org/wikipedia/commons/9/92/Zee_Cinema_2025.svg", href: "https://www.zee.com/business_channels/regional-entertainment-channels/zee-cinema/" },
  newton: { name: "Prime Video", logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Prime_Video_logo_%282024%29.svg", href: "https://www.primevideo.com/" },
  "love-hostel": { name: "ZEE5", logo: zee5Logo, href: "https://www.zee5.com/" },
  "x-past-is-present": { name: "YouTube", logo: "https://cdn.simpleicons.org/youtube/FF0033" },
  rukh: { name: "YouTube", logo: "https://cdn.simpleicons.org/youtube/FF0033" },
  "tryst-with-destiny": { name: "SonyLIV", logo: "https://upload.wikimedia.org/wikipedia/commons/f/f7/SonyLIV_2020.png", href: "https://www.sonyliv.com/" },
  waiting: { name: "JioHotstar", logo: "https://cdn.jiostar.com/jiostar/wp-content/uploads/2025/07/JioHot-Star-1.png", href: "https://www.hotstar.com/in" },
};
const galleryFiles = import.meta.glob("../../assets/film-gallery/**/*.jpg", { eager: true, import: "default" });
const dhanakGalleryFiles = import.meta.glob("../../assets/DHANAK/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const masaanGalleryFiles = import.meta.glob("../../assets/MASAAN/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const newtonGalleryFiles = import.meta.glob("../../assets/NEWTON/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const loveHostelGalleryFiles = import.meta.glob("../../assets/LOVE-HOSTEL/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const xPastIsPresentGalleryFiles = import.meta.glob("../../assets/X-PAST-IS-PRESENT/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const rukhGalleryFiles = import.meta.glob("../../assets/RUKH/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const waitingGalleryFiles = import.meta.glob("../../assets/WAITING/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const trystGalleryFiles = import.meta.glob("../../assets/TRYST-WITH-DESTINY/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}", { eager: true, import: "default" });
const galleryBySlug = Object.entries(galleryFiles).reduce((galleries, [path, poster]) => {
  const match = path.match(/film-gallery\/([^/]+)\/([^/]+)$/);
  if (!match) return galleries;
  const [, slug, filename] = match;
  (galleries[slug] ||= []).push({ poster, alt: `${slug.replaceAll("-", " ")} gallery image ${filename.match(/-(\d+)\.jpg$/)?.[1] || ""}` });
  return galleries;
}, {});
galleryBySlug.dhanak = Object.entries(dhanakGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Dhanak gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug.masaan = Object.entries(masaanGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Masaan gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug.newton = Object.entries(newtonGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Newton gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug["love-hostel"] = Object.entries(loveHostelGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Love Hostel gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug["x-past-is-present"] = Object.entries(xPastIsPresentGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `X Past Is Present gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug.rukh = Object.entries(rukhGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Rukh gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug.waiting = Object.entries(waitingGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Waiting gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug["tryst-with-destiny"] = Object.entries(trystGalleryFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([path, poster], index) => ({
    poster,
    alt: `Tryst with Destiny gallery image ${index + 1} (${path.split("/").pop()})`,
  }));
galleryBySlug.siya = siyaImages.map((poster, index) => ({ poster, alt: `Siya gallery image ${index + 1}` }));
const demoFilmography = filmography.filter((film) => demoArtwork[film.slug]).reduce((entries, film) => {
  const poster = demoArtwork[film.slug];
  const genre = demoGenres[film.slug] || "Drama";
  const customDetails = customFilmDetails[film.slug];
  entries[film.slug] = {
    title: customDetails?.title || film.title,
    watchHeading: sectionFourStories[film.slug]?.heading || `${film.title}.`,
    year: customDetails?.year || film.year,
    language: customDetails?.language || "Hindi",
    genre: customDetails?.genre || genre,
    tagline: customDetails?.tagline,
    director: customDetails?.director || film.director,
    storyHeading: customDetails?.storyHeading || "Story",
    story: customDetails?.story || film.synopsis,
    credits: [
      ["Directed by", customDetails?.director || film.director],
      ["Starring", customDetails?.starring || film.starring.join(", ")],
      ["Genre", customDetails?.genre || genre],
      ["Release", customDetails?.release || film.release || film.year],
    ],
    featureStill: demoFeatureStills[film.slug] || poster,
    poster,
    video: demoFeatureVideos[film.slug],
    trailerId: demoTrailerIds[film.slug],
    trailerDescription: customDetails?.trailerDescription || `Watch the official trailer for ${film.title}.`,
    galleryDescription: customDetails?.galleryDescription || `${film.title} film artwork.`,
    synopsis: sectionFourStories[film.slug]?.synopsis || `A story from the making of ${film.title}.`,
    scenes: [],
    gallery: [{ poster, alt: `${film.title} film poster` }],
  };
  return entries;
}, {});

export default function FilmDetailsPage({ slug = "masaan" }) {
  const featuredFilm = featuredFilmDetails[slug];
  const selectedFilm = featuredFilm || films[slug] || demoFilmography[slug] || films.masaan;
  const gallery = featuredFilm?.gallery || (galleryBySlug[slug]?.length ? galleryBySlug[slug] : selectedFilm.gallery);
  // Keep the Masaan story gallery concise; the remaining source images stay intact.
  const film = {
    ...selectedFilm,
    gallery: slug === "masaan" ? gallery.slice(0, 8) : slug === "siya" ? gallery.slice(1, -1) : gallery,
  };
  const filmClass = `${film.title.toLowerCase()}-detail-page`;
  const displayTitle = slug === "tryst-with-destiny" ? "TWD" : film.title;
  const trailerSectionId = `${slug}-trailer`;
  const startLoveHostelVideoAt = (event) => {
    const video = event.currentTarget;
    video.currentTime = Math.min(15, Math.max(0, video.duration - 0.5));
  };
  const replayLoveHostelVideoFromStart = (event) => {
    const video = event.currentTarget;
    video.currentTime = Math.min(15, Math.max(0, video.duration - 0.5));
    video.play().catch(() => {});
  };
  return (
    <section id="film-details" className={`about-imdb-page ${filmClass}`}>
      <div className="imdb-about-layout">
        <div className="film-details-banner">
          {film.video ? <video
            src={film.video}
            poster={film.featureStill}
            autoPlay
            muted
            loop={slug !== "love-hostel"}
            playsInline
            preload="auto"
            data-loader-media="critical"
            onLoadedMetadata={slug === "love-hostel" ? startLoveHostelVideoAt : undefined}
            onEnded={slug === "love-hostel" ? replayLoveHostelVideoFromStart : undefined}
            aria-label={`${film.title} film excerpt, playing on a continuous loop`}
          /> : (
            <img
              className="film-details-banner-still"
              src={film.featureStill}
              alt=""
              onError={(event) => {
                if (event.currentTarget.getAttribute("src") !== film.poster) event.currentTarget.src = film.poster;
              }}
            />
          )}
          <div className="film-details-banner-wash" aria-hidden="true" />
          <div className="film-details-banner-copy">
            <h1>{displayTitle.toUpperCase()}</h1>
            {film.presenter && <span className="film-details-presenter">{film.presenter.toUpperCase()}</span>}
            {film.tagline && <span className="film-details-tagline">{film.tagline}</span>}
            <ul aria-label="Film details">
              <li>{film.year}</li>
              <li>{film.language.toUpperCase()}</li>
              <li>{film.genre.toUpperCase()}</li>
            </ul>
          </div>
          <div className="film-details-banner-credit">
            <span>DIRECTED BY</span>
            <b>{film.director.toUpperCase()}</b>
          </div>
        </div>

        <section className="film-story-compact" aria-label={`${film.title} story and credits`}>
          <div className="film-story-inner film-details-story-inner">
            <div className="film-details-story-intro">
              <h2>{film.story ? film.storyHeading : "Film credits"}</h2>
              {film.story && <p className="film-logline">{film.story}</p>}
            </div>
            <dl className="film-story-credits">
              {(featuredFilm?.credits || [["Directed by", film.director], ["Starring", film.credits.find(([label]) => label === "Starring")?.[1] || film.credits.find(([label]) => label.startsWith("Starring"))?.[1] || "Cast details coming soon"], ["Genre", film.genre], ["Release", film.credits.find(([label]) => label === "Release")?.[1] || film.credits.find(([label]) => label.includes("release"))?.[1] || film.year]]).map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {(film.trailerId || film.trailerVideo) && <FilmTrailerSection
          filmName={film.title}
          backgroundTitle={displayTitle}
          videoId={film.trailerId}
          videoSrc={film.trailerVideo}
          poster={film.trailerPoster || film.featureStill || film.poster}
          description={film.trailerDescription}
          sectionId={trailerSectionId}
        />}
        {(film.trailerId || watchPlatforms[slug]?.href) && <FilmWatchSection
          filmName={film.title}
          heading={film.watchHeading}
          poster={film.poster}
          landscapePoster={featuredFilm?.trailerPoster || (slug === "siya" ? siyaLandscapePoster : slug === "dhanak" ? dhanakLandscapePoster : undefined)}
          trailerId={film.trailerId}
          synopsis={film.synopsis}
          platform={film.platform || { ...(watchPlatforms[slug] || watchPlatforms.masaan), href: watchPlatforms[slug]?.href || `https://www.youtube.com/watch?v=${film.trailerId}` }}
        />}
        <FilmGallery
          filmName={film.title}
          description={film.galleryDescription || (slug === "siya"
            ? "Film stills and photographs from the making of Siya."
            : "A glimpse of Masaan and selected scenes from the film")}
          images={film.gallery}
        />
      </div>
    </section>
  );
}
