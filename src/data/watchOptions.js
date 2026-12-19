import zee5Logo from "../assets/logo/zee5-logo.svg";

const zee5 = {
  name: "ZEE5",
  logo: zee5Logo,
  tone: "zee5",
  href: "https://www.zee5.com/movies/details/siya/0-0-1z5375872",
};

export const watchOptions = [
  {
    id: "stream",
    label: "Stream On",
    description: "Watch Siya on ZEE5.",
    providers: [zee5],
  },
  {
    id: "buy",
    label: "Buy On",
    description: "No verified digital purchase listing for India is currently available.",
    providers: [],
  },
  {
    id: "rent",
    label: "Rent On",
    description: "No verified digital rental listing for India is currently available.",
    providers: [],
  },
  {
    id: "bluray",
    label: "Own Blu-ray From",
    description: "No verified Blu-ray listing for India is currently available.",
    providers: [],
  },
];
