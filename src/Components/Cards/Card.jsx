import styles from "./Card.module.css";

export function Card(props) {
  console.log(props);
  return (
    <div className={styles.card_container}>
      <div className={styles.logo}>
        <img src={props.companyLogo} alt="logo" />
        <div className={styles.save}>
          <h6>Save</h6>
          <img
            src="https://i.pinimg.com/736x/07/07/c7/0707c7cbf51159718d7596abb19f0562.jpg"
            alt="save"
          />
        </div>
      </div>

      <div className={styles.mid_content}>
        <h2>
          {props.companyName}{" "}
          <span className={styles.days}>{props.daysPosted} days ago</span>
        </h2>
        <h3>{props.designation}</h3>
        <div className={styles.button}>
          <button className={styles.btn}>{props.tag1}</button>
          <button className={styles.btn}>{props.tag2}</button>
        </div>
      </div>

      <div className={styles.lower_content}>
        <div className={styles.salary}>
          <div className={styles.price}>{props.pay}</div>
          <div className={styles.location}>{props.location}</div>
        </div>
        <div>
          <button className={styles.apply_btn}>Apply</button>
        </div>
      </div>
    </div>
  );
}
