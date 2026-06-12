import { Deck } from "@/components/Deck";
import { slides, slideTitles } from "@/slides";

export default function App() {
  return <Deck slides={slides} titles={slideTitles} />;
}
