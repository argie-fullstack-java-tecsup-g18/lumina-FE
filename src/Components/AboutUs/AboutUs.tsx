import logoLumina from '../../assets/images/rebrand-lumina-logo.avif'
import './AboutUs.css'

export interface AboutUsProps {
  logoUrl?: string
  historyImagePrimaryUrl?: string
  historyImageSecondaryUrl?: string
}

const DEFAULT_HISTORY_IMG_1 =
  'https://res.cloudinary.com/zj7mojiw/image/upload/v1794504111/mujer_en_vela.png'
const DEFAULT_HISTORY_IMG_2 =
  'https://res.cloudinary.com/zj7mojiw/image/upload/v1794507888/Momento_acogedor_con_caf%C3%A9_y_libros.png'

export const AboutUs = ({
  logoUrl = logoLumina,
  historyImagePrimaryUrl = DEFAULT_HISTORY_IMG_1,
  historyImageSecondaryUrl = DEFAULT_HISTORY_IMG_2,
}: AboutUsProps) => {
  return (
    <section id="nosotros" className="about" aria-labelledby="about-title">
      <div className="about__inner">
        <header className="about__header">
          <h2 id="about-title" className="page-title">
            Conoce un poco más de Lumina
          </h2>
        </header>

        <section className="about__purpose">
          <div className="about__text-block">
            <h3 className="about__subtitle">Visión</h3>
            <p className="about__paragraph">
              Convertir a Lumina en una marca referente en experiencias
              sensoriales de bienestar y personalización, integrando una
              experiencia digital que permita a las personas descubrir y crear
              sus propios rituales, demostrando que el autocuidado puede
              comenzar con pequeños momentos cotidianos.
            </p>
          </div>

          <div className="about__logo-block">
            <img
              src={logoUrl}
              alt="Logo oficial de Lumina"
              loading="lazy"
              className="about__logo-img"
            />
            <h6 className="about__slogan">
              Enciende la calma, ilumina tu esencia.
            </h6>
          </div>

          <div className="about__text-block">
            <h3 className="about__subtitle">Misión</h3>
            <p className="about__paragraph">
              Crear velas aromáticas personalizadas que transformen momentos
              cotidianos en experiencias sensoriales de pausa y bienestar,
              permitiendo que cada persona cree un espacio propio para
              desconectarse del ritmo acelerado y reconectar consigo mismo.
            </p>
          </div>
        </section>

        <section className="about__history">
          <div className="about__history-top">
            <div className="about__history-media">
              <img
                src={historyImagePrimaryUrl}
                alt="Orígenes de la marca"
                className="about__history-img about__history-img--primary"
              />
              <img
                src={historyImageSecondaryUrl}
                alt="Equipo creativo"
                className="about__history-img about__history-img--secondary"
              />
            </div>

            <div className="about__history-intro">
              <h3 className="about__subtitle">Nuestra historia</h3>

              <p className="about__paragraph">
                Todo comenzó con una idea: hacer una pausa.
              </p>

              <p className="about__paragraph">
                Vivimos rodeados de prisas, responsabilidades y días que parecen
                pasar demasiado rápido. Muchas veces olvidamos dedicar unos
                minutos a nosotros mismos, respirar y disfrutar de las pequeñas
                cosas que hacen especial la vida.
              </p>

              <p className="about__paragraph">
                De esa reflexión nació Lumina, un proyecto creado con el
                propósito de transformar momentos cotidianos en pequeños
                rituales de bienestar.
              </p>

              <p className="about__paragraph">
                Creemos que una vela es mucho más que una fuente de luz. Es una
                invitación a detenerse, crear un ambiente especial, despertar
                los sentidos y encontrar un espacio de tranquilidad en medio de
                la rutina.
              </p>
            </div>
          </div>

          <div className="about__history-bottom">
            <p className="about__paragraph">
              Cada una de nuestras velas está inspirada en emociones, momentos y
              experiencias que nos recuerdan la importancia de cuidarnos,
              reconectar con nosotros mismos y encontrar nuestra propia luz.
            </p>

            <p className="about__paragraph">
              Así nació Lumina: de la ilusión de crear algo que transmitiera
              calma, calidez y significado. Una marca que busca acompañarte en
              tus momentos de descanso, celebración, reflexión y amor propio.
            </p>

            <p className="about__paragraph">
              Hoy queremos compartir contigo esa esencia y recordarte que no
              necesitas una ocasión especial para regalarte un momento de paz.
            </p>

            <p className="about__history-highlight">Lumina. Habita tu pausa.</p>
          </div>
        </section>
      </div>
    </section>
  )
}

export default AboutUs
