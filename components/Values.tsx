import Image from 'next/image'

const values = [
  {
    title: 'Precision in Every Diagnosis',
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400&q=80',
    highlight: false,
  },
  {
    title: 'Personalized Treatment Plans',
    image: 'https://images.unsplash.com/photo-1576765608866-5b51046452be?w=400&q=80',
    highlight: false,
  },
  {
    title: 'Compassionate Patient Care',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80',
    highlight: false,
  },
  {
    title: 'Global Standards & Expertise',
    description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer has been the industry\'s standard dummy text ever since the 1500s.',
    image: null,
    highlight: true,
  },
]

export default function Values() {
  return (
    <section id="values" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Our Values</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {values.map((value) =>
            value.highlight ? (
              <div
                key={value.title}
                className="rounded-2xl bg-primary-700 p-6 flex flex-col justify-between min-h-[280px]"
              >
                <div>
                  <h3 className="text-white font-semibold text-lg leading-snug mb-4">{value.title}</h3>
                  <p className="text-primary-200 text-sm leading-relaxed">{value.description}</p>
                </div>
                <button className="self-end w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mt-4 hover:bg-white/30 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            ) : (
              <div
                key={value.title}
                className="rounded-2xl overflow-hidden relative min-h-[280px] group cursor-pointer"
              >
                {value.image && (
                  <Image
                    src={value.image}
                    alt={value.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white font-semibold text-base leading-snug">{value.title}</p>
                </div>
              </div>
            )
          )}
        </div>

        <div className="flex justify-center">
          <a href="#" className="btn-primary px-8">
            Explore
          </a>
        </div>
      </div>
    </section>
  )
}
