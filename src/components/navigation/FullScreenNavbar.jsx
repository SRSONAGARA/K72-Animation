import { useGSAP } from '@gsap/react'
import { X } from 'lucide-react'
import { useContext, useRef } from 'react'
import { NavbarContext } from '../../context/NavContext';
import gsap from 'gsap';

const FullScreenNavbar = () => {
    const fullNavLinksRef = useRef(null)
    const fullScreenRef = useRef(null)
    const [navOpen, setNavOpen] = useContext(NavbarContext);


    function gsapAnimation() {
        const tl = gsap.timeline()
        tl.to('.fullscreennav', {
            display: 'block'
        })
        tl.to('.stairing', {
            delay: 0.2,
            height: '100%',
            stagger: {
                amount: -0.3
            }
        })
        tl.to('.link', {
            opacity: 1,
            rotateX: 0,
            stagger: {
                amount: 0.3
            }
        })
        tl.to('.navlink', {
            opacity: 1
        })
    }

    function gsapAnimationReverse() {
        const tl = gsap.timeline()
        tl.to('.link', {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: 0.1
            }
        })
        tl.to('.stairing', {
            height: 0,
            stagger: {
                amount: 0.1
            }
        })
        tl.to('.navlink', {
            opacity: 0
        })
        tl.to('.fullscreennav', {
            display: 'none',
        })
    }


    useGSAP(function () {
        if (navOpen) {

            gsapAnimation()
        } else {

            gsapAnimationReverse()

        }
    }, [navOpen])

    return (
        <div ref={fullScreenRef} id='fullscreennav' className='fullscreennav hidden text-white overflow-hidden h-screen w-full z-50 absolute uppercase'>
            <div className='h-screen w-full fixed'>
                <div className='h-full w-full flex'>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                </div>
            </div>

            <div ref={fullNavLinksRef} className='relative min-h-screen flex flex-col'>
                <div className="navlink flex w-full justify-between items-start">
                    <div className='p-2 '>
                        <svg xmlns="http://www.w3.org/2000/svg" width="103" height="44" viewBox="0 0 103 44" color=''>
                            <path fillRule="evenodd" fill='white' d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                        </svg>
                    </div>
                    <X
                        absoluteStrokeWidth
                        strokeWidth={0.3}
                        className="block h-30 w-30 scale-150 text-white hover:text-[#D3FD50] transition-colors cursor-pointer"
                        onClick={() => {
                            setNavOpen(false);
                        }}
                    />
                </div>
                <div>
                    <div className='link origin-top relative border-t border-white cursor-pointer'>
                        <h1 className='font-[font2] text-4xl lg:text-[8vw] text-center  lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>PROJECTS</h1>
                        <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEE EVERYTHING</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEE EVERYTHING</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEE EVERYTHING</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEE EVERYTHING</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t border-white cursor-pointer'>
                        <h1 className='font-[font2] text-4xl lg:text-[8vw] text-center  lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>AGENCY</h1>
                        <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>KNOW US</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>KNOW US</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>KNOW US</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>KNOW US</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-t border-white cursor-pointer'>
                        <h1 className='font-[font2] text-4xl lg:text-[8vw] text-center  lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>CONTACT</h1>
                        <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEND US A FAX</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEND US A FAX</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEND US A FAX</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>SEND US A FAX</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top relative border-y border-white cursor-pointer'>
                        <h1 className='font-[font2] text-4xl lg:text-[8vw] text-center  lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>BLOG</h1>
                        <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
                            <div className='moveX flex items-center'>
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>READ ARTICLES</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>READ ARTICLES</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>READ ARTICLES</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h1 className='whitespace-nowrap  font-[font2] text-4xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-3 pt-1 uppercase'>READ ARTICLES</h1>
                                <img className='lg:h-20 h-8 rounded-full shrink-0 lg:w-50 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='mt-auto flex gap-4 text-[14px] font-medium pb-6 justify-center'>
                    <h3 className='cursor-pointer hover:text-[#D3FD50]'>Privacy policy</h3>
                    <h3 className='cursor-pointer hover:text-[#D3FD50]'>Privacy notice</h3>
                    <h3 className='cursor-pointer hover:text-[#D3FD50]'>Ethics report</h3>
                    <h3 className='cursor-pointer hover:text-[#D3FD50]'>Consent choices</h3>
                </div>
            </div>
        </div>

    )
}

export default FullScreenNavbar