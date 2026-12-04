'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Slide {
  id: number
  image: string
  alt: string
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QhdeN47XUDJU7nRBpbftAm4LvRJYHz.png',
    alt: 'Electrician with multimeter testing electrical panel',
  },
  {
    id: 2,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z7vBFMXeNZ3PNZ0KX9bPKHSW2zSVo9.png',
    alt: 'Electrician managing cables in control panel',
  },
  {
    id: 3,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aTMvI9gYoXKUsFf58x6mJJcH2WDV6I.png',
    alt: 'Electricians working on power transmission pole with safety equipment',
  },
  {
    id: 4,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-M14buiLEyN8RhR25W1MFZTl8leEN6x.png',
    alt: 'Electrician inspecting circuit breaker panel',
  },
  {
    id: 5,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hJYovInCJt5P5pgOcOeQm6ZfYADOMk.png',
    alt: 'Technician working on electrical control cabinet',
  },
  {
    id: 6,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-w6OnnKq4FNPLF3XFgxOj3whppnQujv.png',
    alt: 'Professional electrician in uniform with safety equipment',
  },
  {
    id: 7,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VOTJmvrBe6dCu1NdpKKBUsNSDYwQDL.png',
    alt: 'Industrial electrical switchboard panel with control systems',
  },
  {
    id: 8,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gKRc2EJPjERdhXh3VdgUzMjwcZhynB.png',
    alt: 'Professional data center cabling infrastructure',
  },
  {
    id: 9,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vYITaGTA4gN6Zi2xTpoZTmFpbBd1GJ.png',
    alt: 'Thermal imaging diagnosis of industrial control system',
  },
  {
    id: 10,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xVm5LGcFXGKJOolINs5UECI0sH5eZn.png',
    alt: 'Fire protection sprinkler system installation',
  },
  {
    id: 11,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OIdQ9Vr9mY6QeV5YBsUr2gtig5DjzW.png',
    alt: 'Residential electrical wiring and socket installation',
  },
  {
    id: 12,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pole-Mounted-Transformer.webp-6zENAUR2qQizI99uBA3YTEucnYHugi.jpeg',
    alt: 'Pole-mounted transformer electrical infrastructure',
  },
  {
    id: 13,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Standards-Compliant_Control_Panel_Design.jpg-OTciT5GVegUQEzjXwhVUuOqZn29ebe.jpeg',
    alt: 'Standards-compliant control panel design with indicator lights',
  },
  {
    id: 14,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bAY4gloL3IQTMT35MPXVlwCAo4yTHu.png',
    alt: 'Security camera installation and mounting system',
  },
  {
    id: 15,
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QhdeN47XUDJU7nRBpbftAm4LvRJYHz.png',
    alt: 'Electrician with multimeter testing electrical panel',
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  useEffect(() => {
    if (!isAutoplay) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5500)

    return () => clearInterval(timer)
  }, [isAutoplay])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX || 0
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0]?.clientX || 0
    handleSwipe()
  }

  const handleSwipe = () => {
    const swipeThreshold = 50
    const diff = touchStartX.current - touchEndX.current

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  return (
    <section
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: 'rgb(245, 241, 235)' }}
      onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides Container - Only background images change */}
      <div className="relative h-full w-full">
        <div className="absolute inset-0">
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].alt}
            fill
            priority={currentSlide === 0}
            sizes="100vw"
            quality={75}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </div>

      {/* Static Content Overlay - Renders once and stays fixed */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <div className="w-full px-4 md:px-8">
          {/* Static Centered Content Container */}
          <div
            className="text-white max-w-4xl mx-auto text-center"
            style={{ fontFamily: '"Geist", sans-serif', pointerEvents: 'auto' }}
          >
            <div className="space-y-6" style={{ fontFamily: '"Geist", sans-serif' }}>
              <h1 
                className="text-4xl md:text-5xl leading-tight"
                style={{ 
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: '60px'
                }}
              >
                Powering Your World
              </h1>

              <p 
                className="font-medium text-blue-300"
                style={{ fontFamily: '"Geist", sans-serif', fontSize: '22px' }}
              >
                Government Licensed Electrical Contractors
              </p>

              <p 
                className="text-base md:text-lg text-gray-200 leading-relaxed"
                style={{ textAlign: 'center' }}
              >
                Delivering trusted electrical contracting services across Maharashtra since 2001. We specialize in residential, commercial, industrial, government, and infrastructure electrical projects with a commitment to safety, quality, and timely execution.
              </p>

              {/* Static Buttons - Stack on mobile, side-by-side on desktop */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center">
                <Link
                  href="/contact"
                  prefetch={false}
                  className="inline-block hover:bg-blue-700 text-white px-8 py-3 rounded transition-all duration-300 transform hover:scale-105 text-center"
                  style={{ fontWeight: 500, backgroundColor: 'rgb(18, 79, 198)', fontFamily: '"Inter", sans-serif' }}
                >
                  Get a Quote
                </Link>
                <Link
                  href="/services"
                  prefetch={false}
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded transition-all duration-300 transform hover:scale-105 text-center"
                  style={{ fontWeight: 500, fontFamily: '"Inter", sans-serif' }}
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-orange-500 w-8'
                : 'bg-white/40 hover:bg-white/60 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <p className="text-white text-sm font-medium">Scroll Down</p>
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  )
}
