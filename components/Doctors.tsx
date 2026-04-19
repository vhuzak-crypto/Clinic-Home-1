import Image from 'next/image'

interface Doctor {
  name: string
  specialty: string
  bio: string
  image: string
  imageRight?: boolean
}

const doctors: Doctor[] = [
  {
    name: 'Dr. John Doe',
    specialty: 'Lorem ipsum has been',
    bio: 'Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
    imageRight: true,
  },
  {
    name: 'Dr. Jane Smith',
    specialty: 'Lorem ipsum has been',
    bio: 'Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer Lorem ipsum.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    imageRight: false,
  },
]

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className={`card overflow-hidden flex flex-col md:flex-row ${doctor.imageRight ? '' : 'md:flex-row-reverse'}`}>
      {/* Text */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
        <p className="text-primary-600 text-sm mt-1 mb-4">{doctor.specialty}</p>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-5">{doctor.bio}</p>
        <a href="#" className="btn-primary text-xs px-4 py-2 self-start mt-5">
          Learn more
        </a>
      </div>

      {/* Image */}
      <div className="md:w-64 lg:w-72 h-56 md:h-auto relative shrink-0">
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          className="object-cover object-top"
        />
      </div>
    </div>
  )
}

export default function Doctors() {
  return (
    <section id="doctors" className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Meet the Doctors</h2>

        <div className="flex flex-col gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  )
}
