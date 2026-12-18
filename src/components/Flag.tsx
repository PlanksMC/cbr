import Image from "next/image";
import styles from "./Flag.module.css";

export function Flag({
  width = 96,
  height = 64,
  priority = false,
}: {
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <span className={styles.frame} aria-label="Flag of the Carboard Republic">
      <Image
        src="/carboard-republic-flag.png"
        alt="Flag of the Carboard Republic"
        width={width}
        height={height}
        priority={priority}
        className={styles.image}
      />
    </span>
  );
}
