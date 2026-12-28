import { formatCredit, getPlace, type PlaceId } from "@/lib/places";
import styles from "./credit.module.css";

interface CreditProps {
  place: PlaceId;
}

export function Credit({ place }: CreditProps) {
  const { credit } = getPlace(place);
  return (
    <a href={credit.url} className={styles.credit}>
      {formatCredit(credit)}
    </a>
  );
}
