import styles from './Card.module.css'

function Card(props){
    return (
        <div className={styles.card}>
            <img src={props.image}></img>
            <h2>{props.city}</h2>
            <h3>{props.price}</h3>
        </div>
    )
}

export default Card;