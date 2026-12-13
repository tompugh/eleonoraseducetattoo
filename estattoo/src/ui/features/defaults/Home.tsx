import { Col, Row } from 'react-bootstrap';
import heroVideo from '../../../assets/hero.mp4';
import pic1 from '../../../assets/h1.png';
import pic2 from '../../../assets/h2.png';
import logo from '../../../assets/logo_w.png';
import defaultDecoration from '../../../assets/decor2.png';
import dec3 from '../../../assets/decor3.png';
import { useInView } from '../../common/hooks/useInView';
import { Carousel } from '../../common/components/Carousel';

import car1 from '../../../assets/carousel/car1.jpeg';
import car2 from '../../../assets/carousel/car2.jpeg';
import car3 from '../../../assets/carousel/car3.jpeg';
import car4 from '../../../assets/carousel/car4.jpeg';
import car5 from '../../../assets/carousel/car5.jpeg';
import car6 from '../../../assets/carousel/car6.jpeg';
import car7 from '../../../assets/carousel/car7.jpeg';
import car8 from '../../../assets/carousel/car8.jpeg';
import { PsButton } from '../../common/components/PsButton';

export const Home = () => {


return (<div className='home'>
    <div className='hero-section'>
        <div className='title-box px-5 mb-0 pb-0'>
            <div className='d-flex align-items-center gap-2 flex-column'>
                    <h1>Eleonora Seduce Tattoo</h1>
                    <img className="logo" src={logo} alt="Logo" width={100} height={100} />
                    <p className='fst-italic text-center mt-0 pt-0'>Artista e tatuatrice</p>
                <span>
                </span>
            </div>
            
            
        </div>
        <div className='media-box'>
            <video width={'100%'} height="100%" autoPlay loop controls style={{ objectFit: 'cover' }} src={heroVideo} itemType='video/mp4'>
                {/* <source src="heroVideo" type="video/mp4"> */}
                Il tuo browser non supporta il tag video.
            </video>
        </div>
    </div>

    <div className='section-separator'>
        <div></div>
    </div>

    <Section 
        title='Nuovo stile adatto a te' 
        text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum consequat mi quis pretium semper. Proin luctus orci ac neque venenatis, quis commodo dolor posuere. Curabitur dignissim sapien quis cursus egestas. Donec blandit auctor arcu, nec pellentesque eros molestie eget. In consectetur aliquam hendrerit. Sed cursus mauris vitae ligula pellentesque, non pellentesque urna aliquet.'
        media={pic1}
        mediaConfig={{
            type: 'img',
            animation: 'zoom'
        }}
        layout={{
            includeEndSeparator: true,
            mediaPositionOnMobile: 'bottom'
        }}
    />

    <Section 
        title={"L'arte del tatuaggio"} 
        text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum consequat mi quis pretium semper. Proin luctus orci ac neque venenatis, quis commodo dolor posuere. Curabitur dignissim sapien quis cursus egestas. Donec blandit auctor arcu, nec pellentesque eros molestie eget. In consectetur aliquam hendrerit. Sed cursus mauris vitae ligula pellentesque, non pellentesque urna aliquet.'
        decoration={dec3}
        media={pic2}
        mediaConfig={{
            type: 'img',
            animation: 'zoom'
        }}
        layout={{
            includeEndSeparator: true,
            renderMediaOnLeftCol: true,
            mediaPositionOnMobile: 'bottom'
        }}
    />

    <div className='mx-2'>
        <TitleBox title={"Il ricamo sardo"} className='p-2 pt-4 text-center' fontSize='4rem'/>
        <Carousel slides={[ car1, car2, car3, car4, car5, car6, car7, car8]}/>

        <div className='d-flex w-100 align-items-center justify-content-center my-5'>
            <PsButton fontSize='1.7rem'>Scopri di più</PsButton>
        </div>
        
        <div className='section-separator mt-3'>
            <div></div>
        </div>
    </div>


    <Section 
        title={"L'arte del tatuaggio"} 
        text='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum consequat mi quis pretium semper. Proin luctus orci ac neque venenatis, quis commodo dolor posuere. Curabitur dignissim sapien quis cursus egestas. Donec blandit auctor arcu, nec pellentesque eros molestie eget. In consectetur aliquam hendrerit. Sed cursus mauris vitae ligula pellentesque, non pellentesque urna aliquet.'
        decoration={dec3}
        media={pic2}
        mediaConfig={{
            type: 'img',
            animation: 'zoom'
        }}
        layout={{
            includeEndSeparator: true,
            renderMediaOnLeftCol: true,
            mediaPositionOnMobile: 'bottom'
        }}
    />

    


    </div>) 
}

export type SectionProps = {
    title?: string;
    decoration?: string; //img path
    text?: string;
    media?: string; //media path
    mediaConfig: {
        type: 'video'|'img'
        animation?: 'zoom'
    }
    layout?: {
        renderMediaOnLeftCol?: boolean;          // default false (media a destra)
        mediaPositionOnMobile?: 'top' | 'bottom'; // default 'top' (mobile/tablet)
        includeEndSeparator?: boolean;           // default false
    };
};

export const Section = ({ title, decoration, text, media, mediaConfig, layout }: SectionProps) => {

    const { ref, inView } = useInView<HTMLDivElement>();
    
    const {
        renderMediaOnLeftCol = false,
        mediaPositionOnMobile = 'top',
        includeEndSeparator = false,
    } = layout ?? {};

    const mediaOnTop = mediaPositionOnMobile === 'top';

    // ordine quando le colonne sono impilate (< lg)
    const mediaStackedOrder = mediaOnTop ? 1 : 2;
    const textStackedOrder = mediaOnTop ? 2 : 1;

    // ordine quando sono affiancate (>= lg)
    const mediaDesktopOrder = renderMediaOnLeftCol ? 1 : 2;
    const textDesktopOrder = renderMediaOnLeftCol ? 2 : 1;

    return (
        <>
            <Row className='section'>
                <Col 
                    xs={{ span: 12, order: textStackedOrder }}
                    lg={{ span: 6, order: textDesktopOrder }}
                >
                    <div className='section-col'>
                        <TitleBox title={title} className='mobile' />
                        <div className='decorator-img text-center mt-1'>
                            <img src={decoration ?? defaultDecoration} alt='' />
                        </div>
                        <p className='ps-text-box mt-5'>{text}</p>
                    </div>
                </Col>

                <Col
                    xs={{ span: 12, order: mediaStackedOrder }}
                    lg={{ span: 6, order: mediaDesktopOrder }}
                >
                    <div className='section-col'>
                        <div className='ps-img-box' >
                            <TitleBox title={title} className='desktop' />
                            {mediaConfig?.type === 'img'}
                                <div ref={ref} className={`${mediaConfig?.animation && mediaConfig?.animation === 'zoom' ? `ps-animation-zoom ${inView ? ' is-visible' : ''}` : ''}`}>
                                    <img src={media} alt=''  />
                                </div>
                        </div>
                    </div>
                </Col>
            </Row>

            {includeEndSeparator && (
                <div className='section-separator'>
                    <div></div>
                </div>
            )}
        </>
    );
};

/**
 * className - mobile o desktop - determina la visualizzazione del titolo in modalità desk o mobile
 * @param param0 
 * @returns 
 */
export const TitleBox = ({title, className, fontSize}: { title: string, className?: 'mobile' | 'desktop' | string, fontSize?: string }) => (
    <div className={`${className} ps-title-box justify-content-center align-items-center flex-column`}>
        <div>
            <h1 style={ fontSize ? { fontSize: fontSize } : undefined}>{title}</h1>
        </div>
        <div className='decorator'>
            <div></div>
        </div>
    </div>
);