import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

export function Carousel({ slides }: { slides: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, slidesToScroll: 'auto' }, [Autoplay()])

  return (
    <div>
      <div ref={emblaRef} className='embla__viewport'>
        <div className='embla__container'>
          {slides.map((slide, i) => (
            <div key={i} className='embla__slide'>
              <img src={slide} />
            </div>
          ))}
        </div>
      </div>
      {/* <button onClick={() => emblaApi?.scrollPrev()}>Indietro</button>
      <button onClick={() => emblaApi?.scrollNext()}>Avanti</button> */}
    </div>
  )
}