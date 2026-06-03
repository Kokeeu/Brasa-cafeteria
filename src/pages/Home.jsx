import GhostPillButton from '../components/GhostPillButton.jsx';
import './Home.css';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=85&auto=format&fit=crop';

function Home() {
  return (
    <section className='home'>
      <div className='home__hero'>
        <img src={HERO_IMAGE} alt='' className='home__bg' />
        <div className='home__content'>
          <div className='home__left'>
            <h1 className='home__headline'>
              El cafe que no se disculpa.
            </h1>
            <p className='home__sub'>
              Granos tostados en la oscuridad de un taller.<br />
             Sin decoracion, sin compromisos.
            </p>
            <GhostPillButton to='/menu' label='Ver el menu' />
          </div>
          <div className='home__right'>
            <p className='home__body'>
              Cada taza es el resultado de un proceso largo y silencioso.
              Tostado lento, servido en silencio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
