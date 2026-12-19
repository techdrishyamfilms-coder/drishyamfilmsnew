import isolaPoster from "../assets/images/movieposter/Isola.jpg";
import { siyaImages } from "./siyaImages";
import masaan from "../assets/images/masaan-our-stories.jpg";
import masaanPoster from "../assets/images/masaan-poster.jpg";
import dhanak from "../assets/images/dhanak-poster.jpg";
import newton from "../assets/images/newton-poster.png";
import siya from "../assets/images/siya-gallery-poster.jpg";
import btsAbout from "../assets/images/about-drishyam-process.png";
import btsStudio from "../assets/images/about-production-house-v2.png";

export const filmography = [
  { slug: "ankhon-dekhi", title: "Aankhon Dekhi", year: "2014", director: "Rajat Kapoor", starring: ["Sanjay Mishra", "Seema Pahwa", "Rajat Kapoor", "Taranjeet"] },
  { slug: "masaan", title: "Masaan", year: "2015", release: "24 July 2015", genre: "Romance / Drama", director: "Neeraj Ghaywan", starring: ["Richa Chadha", "Sanjay Mishra", "Vicky Kaushal", "Pankaj Tripathi", "Shweta Tripathi"] },
  { slug: "umrika", title: "Umrika", year: "2015", director: "Prashant Nair", starring: ["Suraj Sharma", "Tony Revolori", "Prateik Babbar", "Smita Tambe", "Adil Hussain"], synopsis: "A young man sets out to discover what lies beyond his village after receiving news from his brother in America." },
  { slug: "waiting", title: "Waiting", year: "2015", release: "27 May 2016", genre: "Drama", director: "Anu Menon", starring: ["Naseeruddin Shah", "Kalki Koechlin", "Rajat Kapoor", "Suhasini Maniratnam"] },
  { slug: "x-past-is-present", title: "X - Past Is Present", year: "2015", release: "20 November 2015", genre: "Anthology / Romance / Drama", director: "Multiple directors", starring: ["Rajat Kapoor", "Radhika Apte", "Swara Bhaskar", "Huma Qureshi", "Aditi Chengappa"] },
  { slug: "dhanak", title: "Dhanak", year: "2016", release: "17 June 2016", genre: "Drama", director: "Nagesh Kukunoor", starring: ["Hetal Gada", "Krrish Chhabria", "Vipin Sharma", "Gulfam Khan"] },
  { slug: "newton", title: "Newton", year: "2017", release: "22 September 2017", genre: "Black comedy / Political satire", director: "Amit V. Masurkar", starring: ["Rajkummar Rao", "Anjali Patil", "Pankaj Tripathi", "Raghubir Yadav"] },
  { slug: "rukh", title: "Rukh", year: "2017", release: "27 October 2017", genre: "Drama / Mystery", director: "Atanu Mukherjee", starring: ["Manoj Bajpayee", "Adarsh Gourav", "Smita Tambe", "Kumud Mishra"] },
  { slug: "kadvi-hawa", title: "Kadvi Hawa", year: "2017", director: "Nila Madhab Panda", starring: ["Sanjay Mishra", "Ranvir Shorey", "Tillotama Shome", "Bhupesh Singh"] },
  { slug: "kaamyaab", title: "Kaamyaab", year: "2019", director: "Hardik Mehta", starring: ["Sanjay Mishra", "Deepak Dobriyal", "Isha Talwar", "Sarika Singh"] },
  { slug: "ram-prasad-ki-tehrvi", title: "Ram Prasad Ki Tehrvi", year: "2019", director: "Seema Pahwa", starring: ["Naseeruddin Shah", "Supriya Pathak", "Konkona Sen Sharma", "Vikrant Massey"] },
  { slug: "tryst-with-destiny", title: "Tryst with Destiny", year: "2020", release: "2020", genre: "Drama / Anthology", director: "Prashant Nair", starring: ["Vineet Kumar Singh", "Jaideep Ahlawat", "Ashish Vidyarthi", "Suhasini Maniratnam"], synopsis: "Four lives intersect in a portrait of contemporary India and the distance between promise and reality." },
  { slug: "love-hostel", title: "Love Hostel", year: "2022", release: "25 February 2022", genre: "Crime thriller", director: "Shanker Raman", starring: ["Vikrant Massey", "Sanya Malhotra", "Bobby Deol", "Raj Arjun"] },
  { slug: "siya", title: "Siya", year: "2022", release: "16 September 2022", genre: "Realist crime drama", director: "Manish Mundra", starring: ["Pooja Pandey", "Vineet Kumar Singh"] },
];

export const internationalFilms = [
  {
    slug: "isola",
    title: "Isola",
    year: "2025",
    director: "Nora Jaenicke",
    starring: ["Joanna Kulig", "Fanny Ardant", "Marco Rossetti"],
    genre: "Drama / Thriller",
    country: "India / Italy",
    language: "English",
    runtime: "91 minutes",
    poster: isolaPoster,
    synopsis: "On a remote Italian island, Joanna lives in isolation with her older husband, Oskar. When Ada arrives to care for him, Joanna finds companionship, but their growing closeness turns into a dangerous struggle for control.",
  },
];

const stills = siyaImages.map((image, index) => ({
  image,
  film: "Siya",
  category: "Film stills",
  title: `Siya / Frame ${String(index + 1).padStart(2, "0")}`,
  alt: `A moment from Siya, film still ${index + 1}`,
}));
export const gallery = [
  { image: masaan, film: "Masaan", category: "Film stills", title: "Masaan / A world by the river", alt: "A cinematic frame from Masaan" },
  { image: dhanak, film: "Dhanak", category: "Posters", title: "Dhanak / A journey of hope", alt: "Dhanak film poster" },
  ...stills.slice(0, 2),
  { image: newton, film: "Newton", category: "Posters", title: "Newton / A matter of conviction", alt: "Newton film poster" },
  { image: masaanPoster, film: "Masaan", category: "Posters", title: "Masaan / The official poster", alt: "Masaan film poster" },
  ...stills.slice(2),
  { image: siya, film: "Siya", category: "Posters", title: "Siya / A voice that matters", alt: "Siya film artwork" },
  { image: btsAbout, film: "Drishyam Films", category: "Behind the scenes", title: "On set / Between takes", alt: "A filmmaker reviewing a screenplay beside a production monitor" },
  { image: btsStudio, film: "Drishyam Films", category: "Behind the scenes", title: "On set / The work behind the frame", alt: "Behind the scenes on an independent film production" },
];
export const awards = [
  { film: "Masaan", event: "Cannes Film Festival", year: "2015", prize: "FIPRESCI Prize", note: "An intimate story. An international resonance.", image: masaanPoster, type: "International recognition" },
  { film: "Masaan", event: "Cannes Film Festival", year: "2015", prize: "Prix de l'Avenir", note: "A distinctive new voice in Indian cinema.", image: masaanPoster, type: "International recognition" },
  { film: "Dhanak", event: "Berlin International Film Festival", year: "2015", prize: "Crystal Bear - Grand Prix", note: "A little hope can travel a very long way.", image: dhanak, type: "International recognition" },
  { film: "Dhanak", event: "National Film Awards", year: null, prize: "Best Children's Film", note: "Celebrating the wonder of a child's world.", image: dhanak, type: "National recognition" },
  { film: "Newton", event: "Berlin International Film Festival", year: "2017", prize: "CICAE Art Cinema Award", note: "A story of conscience, seen around the world.", image: newton, type: "International recognition" },
  { film: "Newton", event: "National Film Awards", year: null, prize: "Best Hindi Film", note: "Independent in spirit. Universal in impact.", image: newton, type: "National recognition" },
];
