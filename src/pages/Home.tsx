import HeroBottom from '../components/home/HeroBottom'
import HomeHeroText from '../components/home/HomeHeroText'
import Video from '../components/home/Video'

const Home = () => {
    return (
        <div className='text-white'>
            <div className='h-screen w-screen fixed'>
                <Video />
            </div>
            <div className='relative pb-5 overflow-hidden flex flex-col justify-center'>
                <HomeHeroText />
                <HeroBottom />
            </div>
        </div>
    )
}

export default Home