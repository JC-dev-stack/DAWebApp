import HolidayHours from './components/HolidayHours'
import LinkButton from './components/LinkButton'
import styles from './App.module.css'

function App() {
    return (
        <main className={styles.main}>
            <div className="container">
                {/* Header */}
                <header className={styles.header}>
                    <img
                        src="/DALogo2.png"
                        alt="DALogo2"
                        className={styles.logo}
                    />
                </header>

                {/* Buttons */}
                <div className={styles.grid}>
                    <LinkButton
                        id="menu"
                        href="/CartaMenu_2026.pdf"
                        label="Ver Carta"
                        variant="primary"
                        icon="menu"
                    />

                    <LinkButton
                        id="christmas"
                        href="/Navidad_2026.pdf"
                        label="Especiales de Navidad"
                        variant="primary"
                        icon="tree"
                    />

                    <LinkButton
                        id="horneado"
                        href="/Carta Servicios Horneado D&A.pdf"
                        label="Servicios de Horneado"
                        variant="primary"
                        icon="oven"
                    />

                    <LinkButton
                        id="whatsapp"
                        href="https://wa.link/gv9pc2"
                        label="Contáctanos por Whatsapp!"
                        variant="accent"
                        icon="whatsapp"
                    />

                    <LinkButton
                        id="location"
                        href="https://maps.app.goo.gl/DsUvNwc1tJbnTiiw8"
                        label="Nuestra ubicación"
                        variant="secondary"
                        icon="location"
                    />
                </div>

                <HolidayHours />

                <p className={styles.privacy}>
                    <a href="/privacidad">Política de privacidad</a>
                </p>
            </div>
        </main>
    )
}

export default App
