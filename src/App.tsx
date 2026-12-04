import { useState } from 'react'
import LinkButton from './components/LinkButton'
import styles from './App.module.css'

function App() {
    const [showModal, setShowModal] = useState(true);

    return (
        <main className={styles.main}>
            {showModal && (
                <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
                    <div
                        className={styles.modalContent}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="navidad-modal-title"
                    >
                        <button
                            className={styles.closeButton}
                            onClick={() => setShowModal(false)}
                            aria-label="Cerrar"
                        >
                            &times;
                        </button>
                        <img
                            src="/pack_navidad.webp"
                            alt="Pack Navideño: panceta o bondiola, tamales, humitas y arroz árabe"
                            className={styles.modalImage}
                        />
                        <p id="navidad-modal-title" className={styles.modalCopy}>
                            Packs navideños para tu mesa.
                        </p>
                        <a
                            className={styles.modalCta}
                            href="/Navidad_2026.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Ver Especiales de Navidad
                        </a>
                    </div>
                </div>
            )}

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
            </div>
        </main>
    )
}

export default App
