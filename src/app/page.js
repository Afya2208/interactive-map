import Image from "next/image";
import styles from "./floor-styles.module.css";
import FirstFloor from "./(components)/first-floor";
import FloorControl from "./(components)/floor-control";
export default function Home() {
  return (
      <FloorControl></FloorControl>
  );
}
