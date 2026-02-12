import styles from './Header.module.css'
import logo from './garuda_indonesia_logo.png'

function Header(){
    return (
        <nav className={styles.navBar}>
            <img src={logo} className={styles.logo}></img>
            <ul>
                <li>Journey</li>
                <li>Destinations</li>
                <li>Offers</li>
            </ul>
        </nav>
    )
}

export default Header;